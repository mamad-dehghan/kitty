import classNames from "classnames";
import { type HTMLAttributes, useState } from "react";
import { createPortal } from "react-dom";
import { useDeferredState } from "../../hooks/useDeferredState";
import { AppLayer } from "../../providers/AppLayer/AppLayer";
import "./Drawer.scss";

type directions = "left" | "right" | "top" | "bottom";

type props = {
  /** @default true */
  blockBottomLayers?: boolean;
  /** @default true */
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
  blockBottomLayers = true,
  closeOnEscape = true,
  ...others
}: props) => {
  // Start closed so a drawer mounted open still plays its enter transition.
  const aa = useDeferredState(isOpen, isOpen ? 0 : 200, false);
  // Keep the open edge while closing even if the parent switches direction.
  const [renderedDirection, setRenderedDirection] = useState(direction);
  if (isOpen && renderedDirection !== direction) {
    setRenderedDirection(direction);
  }
  if (!isOpen && !aa) return null;

  const sheet = variant === "sheet";

  return createPortal(
    <AppLayer
      closeOnEscape={closeOnEscape}
      blockBottomLayers={blockBottomLayers}
      className={classNames(
        "drawer-layer",
        `direction-${renderedDirection}`,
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
