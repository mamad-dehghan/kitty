import classNames from "classnames";
import { type HTMLAttributes } from "react";
import { createPortal } from "react-dom";
import { useDeferredState } from "../../hooks/useDeferredState";
import { AppLayer } from "../../providers/AppLayer/AppLayer";
import "./Drawer.scss";

type directions = "left" | "right" | "top" | "bottom";

type props = {
  /** @default false */
  blockBottomLayers?: boolean;
  /** @default false */
  closeOnEscape?: boolean;
  /** @default true */
  isOpen?: boolean;
  direction: directions;
  mountElement?: HTMLElement;
  onClose: () => void;
  /** Surface styling for any edge. @default "default" */
  variant?: "default" | "sheet";
} & Omit<HTMLAttributes<HTMLDivElement>, "onClick">;

export const Drawer = ({
  isOpen = true,
  direction,
  className,
  children,
  mountElement,
  variant = "default",
  ...others
}: props) => {
  // Start closed so a drawer mounted open still plays its enter transition.
  const aa = useDeferredState(isOpen, isOpen ? 0 : 200, false);
  if (!isOpen && !aa) return null;

  const sheet = variant === "sheet";

  return createPortal(
    <AppLayer
      closeOnEscape
      blockBottomLayers
      className={classNames(
        "drawer-layer",
        `direction-${direction}`,
        className,
        sheet && "drawer-layer--sheet",
      )}
      onClick={others.onClose}
      {...others}
    >
      <div
        className={classNames(
          "drawer-content",
          sheet && "drawer-content--sheet",
          isOpen && aa && "open",
        )}
        onClick={(event) => {
          event.stopPropagation();
        }}
      >
        {children}
      </div>
    </AppLayer>,
    mountElement ?? document.getElementById("theme-provider")!,
    others.id,
  );
};
