import {
  CaretLeftIcon,
  CaretRightIcon,
  type Icon,
} from "@phosphor-icons/react";
import classNames from "classnames";
import React, {
  type KeyboardEvent,
  type MouseEventHandler,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { useBreakpoint } from "../../hooks/useBreakpoint";
import { AppLayer } from "../../providers/AppLayer/AppLayer";
import { isSheetLayout } from "../../providers/Theme/media";
import { type breakPointType } from "../../providers/Theme/types";
import { Divider } from "../Divider/Divider";
import { Drawer } from "../Drawer/Drawer";
import { MultiContent } from "../MultiContent/MultiContent";
import { type marginsT, type positionType } from "../PlaceFinder/finder";
import { PlaceFinder } from "../PlaceFinder/PlaceFinder";
import "./Menu.scss";
import { MenuItem } from "./MenuItem";
import { menuSheetHeight } from "./menuSheetHeight";

type actionListItemType = {
  label: string;
  leadingIcon?: Icon;
  trailingIcon?: ReactNode;
  items?: never;
  onClick: MouseEventHandler<HTMLButtonElement>;
};

type nestedListItemType = {
  label: string;
  leadingIcon?: Icon;
  trailingIcon?: ReactNode;
  items: list[];
  onClick?: never;
};

type list = actionListItemType | nestedListItemType | "separator";

const isActionCell = (item: list): item is actionListItemType => {
  return (
    typeof item !== "string" &&
    "onClick" in item &&
    typeof item.onClick === "function"
  );
};
const isSeparator = (item: list): item is "separator" => {
  return typeof item === "string";
};
// const isNestedCell = (item: list): item is nestedListItemType => {
//   return typeof item !== "string" && "subMenu" in item && Array.isArray(item.subMenu);
// };

type props = {
  hideLeadingIcon?: boolean; // TODO: add hide , show, auto
  className?: string;
  fitContent?: boolean;
  compact?: boolean;
  onClose: () => void;
  items: list[];
  targetEl?: DOMRect;
  isOpen: boolean;
  position?: positionType;
  margins?: marginsT;
  /** Names the sheet menu. @default "Menu" */
  ariaLabel?: string;
  /** Maps the anchored/sheet layout to breakpoints. */
  media?: breakPointType;
  layerID: string;
};

// TODO: add hover open sub menu mode
// TODO: add grouping

export const Menu = React.memo(
  ({
    isOpen,
    onClose,
    media,
    ariaLabel,
    ...props
  }: Omit<props, "layerID">) => {
    const id = useId();
    const breakpoint = useBreakpoint();
    const sheet = isSheetLayout(media, breakpoint);

    if (sheet) {
      return (
        <Drawer
          direction="bottom"
          isOpen={isOpen}
          onClose={onClose}
          variant="sheet"
          id={id}
          role="dialog"
          aria-modal="true"
          aria-label={ariaLabel ?? "Menu"}
        >
          <MenuSheet
            items={props.items}
            hideLeadingIcon={props.hideLeadingIcon}
            className={props.className}
            compact={props.compact}
            fitContent={props.fitContent}
            onClose={onClose}
            layerID={id}
          />
        </Drawer>
      );
    }

    if (!isOpen || !props.targetEl) return null;

    return createPortal(
      <AppLayer
        onClose={onClose}
        closeOnEscape
        blockBottomLayers
        onClick={onClose}
        className="menu-layer"
        id={id}
      >
        <MenuContent onClose={onClose} layerID={id} {...props} />
      </AppLayer>,
      document.getElementById("theme-provider")!,
      id,
    );
  },
  (a, b) =>
    a.isOpen === b.isOpen &&
    a.media === b.media &&
    a.ariaLabel === b.ariaLabel,
);

type menuContentProps = Omit<props, "isOpen" | "media" | "ariaLabel">;

const MenuContent = ({
  fitContent,
  items,
  hideLeadingIcon,
  className,
  compact,
  targetEl,
  onClose,
  position,
  margins,
  layerID,
}: menuContentProps) => {
  return (
    <PlaceFinder
      targetEl={targetEl}
      position={position}
      margins={margins}
      className={classNames(
        // TODO: add scroller styles
        "menu scroller",
        fitContent && "fit-content",
        compact && "compact",
        hideLeadingIcon && "hide-leading-icons",
        className,
      )}
      onClick={(event) => {
        if ((event.target as HTMLElement)?.classList.contains("menu")) {
          event.stopPropagation();
        }
      }}
    >
      <MenuList
        items={items}
        hideLeadingIcon={hideLeadingIcon}
        className={className}
        compact={compact}
        fitContent={fitContent}
        onClose={onClose}
        layerID={layerID}
      />
    </PlaceFinder>
  );
};

type menuSheetProps = Pick<
  props,
  | "items"
  | "hideLeadingIcon"
  | "className"
  | "compact"
  | "fitContent"
  | "onClose"
  | "layerID"
>;

const MenuSheet = ({
  items,
  hideLeadingIcon,
  className,
  compact,
  fitContent,
  onClose,
  layerID,
}: menuSheetProps) => {
  const [path, setPath] = useState<nestedListItemType[]>([]);
  const [direction, setDirection] = useState<"left" | "right">("left");
  const currentItems = path.at(-1)?.items ?? items;

  const openNested = (item: nestedListItemType) => {
    setDirection("left");
    setPath((current) => [...current, item]);
  };

  const back = () => {
    setDirection("right");
    setPath((current) => current.slice(0, -1));
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLSpanElement>) => {
    if (event.key === "Escape" && path.length > 0) {
      event.preventDefault();
      event.stopPropagation();
      back();
    }
  };

  const height = menuSheetHeight(
    currentItems,
    Boolean(compact),
    path.length > 0,
  );
  const levelKey = path.map((item) => item.label).join("\u0000") || "root";

  return (
    <MultiContent
      width="100%"
      height={`min(${height}px, calc(90dvh - 32px))`}
      transitionTo={direction}
      wrapperProps={{
        className: "menu-sheet-levels",
        onKeyDown: handleKeyDown,
      }}
    >
      <MenuSheetLevel
        key={levelKey}
        items={currentItems}
        hasBack={path.length > 0}
        onBack={back}
        onNestedOpen={openNested}
        hideLeadingIcon={hideLeadingIcon}
        className={className}
        compact={compact}
        fitContent={fitContent}
        onClose={onClose}
        layerID={layerID}
      />
    </MultiContent>
  );
};

type menuSheetLevelProps = menuSheetProps & {
  hasBack: boolean;
  onBack: () => void;
  onNestedOpen: (item: nestedListItemType) => void;
};

const MenuSheetLevel = ({
  items,
  hasBack,
  onBack,
  onNestedOpen,
  hideLeadingIcon,
  className,
  compact,
  fitContent,
  onClose,
  layerID,
}: menuSheetLevelProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      ref.current?.querySelector("button")?.focus();
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      ref={ref}
      className={classNames(
        "menu menu--sheet",
        fitContent && "fit-content",
        compact && "compact",
        hideLeadingIcon && "hide-leading-icons",
        className,
      )}
    >
      {hasBack ? (
        <>
          <MenuItem
            title="Back"
            LeadingIcon={CaretLeftIcon}
            leadingIconWeight="fill"
            onClick={onBack}
          />
          <Divider type="fullWidth" />
        </>
      ) : undefined}
      <MenuList
        items={items}
        hideLeadingIcon={hideLeadingIcon}
        className={className}
        compact={compact}
        fitContent={fitContent}
        onClose={onClose}
        layerID={layerID}
        onNestedOpen={onNestedOpen}
      />
    </div>
  );
};

type menuListProps = Pick<
  props,
  | "items"
  | "hideLeadingIcon"
  | "className"
  | "compact"
  | "fitContent"
  | "onClose"
  | "layerID"
> & {
  onNestedOpen?: (item: nestedListItemType) => void;
};

const MenuList = ({
  items,
  hideLeadingIcon,
  className,
  compact,
  fitContent,
  onClose,
  layerID,
  onNestedOpen,
}: menuListProps) => {
  const [openSection, setOpenSection] = useState<string | undefined>(undefined);

  return (
    <>
      {items.map((item, index) => {
        if (isSeparator(item))
          return <Divider key={"divider" + index} type="fullWidth" />;
        else if (isActionCell(item))
          return (
            <MenuItem
              key={item.label}
              title={item.label}
              onClick={item.onClick}
              TrailingIcon={item.trailingIcon}
              LeadingIcon={item.leadingIcon}
            />
          );
        else if (onNestedOpen)
          return (
            <MenuItem
              key={item.label}
              title={item.label}
              LeadingIcon={item.leadingIcon}
              TrailingIcon={<CaretRightIcon weight={"fill"} />}
              onClick={() => onNestedOpen(item)}
            />
          );
        else
          return (
            <NestedMenuItem
              isOpen={item.label === openSection}
              key={item.label}
              item={item}
              compact={compact}
              fitContent={fitContent}
              hideLeadingIcon={hideLeadingIcon}
              className={className}
              toggleOpen={() =>
                setOpenSection((current) =>
                  current === item.label ? undefined : item.label,
                )
              }
              onClose={onClose}
              layerID={layerID}
            />
          );
      })}
    </>
  );
};

type nestedMenuItemType = {
  item: nestedListItemType;
  hideLeadingIcon?: boolean;
  className?: string;
  fitContent?: boolean;
  compact?: boolean;
  isOpen: boolean;
  toggleOpen: () => void;
  onClose: () => void;
  layerID: string;
};
const NestedMenuItem = React.memo(
  ({
    item,
    isOpen,
    toggleOpen,
    onClose,
    className,
    compact,
    fitContent,
    hideLeadingIcon,
    layerID,
  }: nestedMenuItemType) => {
    const [targetEl, setTargetEl] = useState<DOMRect | undefined>(undefined);
    return (
      <>
        <MenuItem
          className={isOpen ? "element--focused" : undefined}
          key={item.label}
          LeadingIcon={item.leadingIcon}
          title={item.label}
          TrailingIcon={<CaretRightIcon weight={"fill"} />}
          onClick={(event) => {
            event.stopPropagation();
            setTargetEl(event.currentTarget.getBoundingClientRect());
            toggleOpen();
          }}
        />

        {targetEl && isOpen ? (
          createPortal(
            <MenuContent
              items={item.items}
              targetEl={targetEl}
              position={[
                { vertical: "bottom", horizontal: "right" },
                { vertical: "top", horizontal: "right" },
                { vertical: "bottom", horizontal: "left" },
                { vertical: "top", horizontal: "left" },
              ]}
              margins={{
                targetEl: { X: 0, Y: -8 - targetEl.height },
                container: { X: 4, Y: 4 },
              }}
              onClose={onClose}
              hideLeadingIcon={hideLeadingIcon}
              className={className}
              fitContent={fitContent}
              compact={compact}
              layerID={layerID}
            />,
            document.getElementById(layerID)!,
          )
        ) : (
          <></>
        )}
      </>
    );
  },
);
