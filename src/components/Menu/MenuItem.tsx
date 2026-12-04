import { type MouseEventHandler, type ReactNode } from "react";
import { type Icon, type IconWeight } from "@phosphor-icons/react";
import classNames from "classnames";

type props = {
  title: string;
  LeadingIcon?: Icon;
  leadingIconWeight?: IconWeight;
  TrailingIcon?: ReactNode;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  disable?: boolean;
  className?: string;
};

export const MenuItem = ({
  title,
  LeadingIcon,
  leadingIconWeight,
  TrailingIcon,
  onClick,
  className,
  disable = false,
}: props) => {
  return (
    <button
      className={classNames("menu-item", className)}
      disabled={disable}
      onClick={onClick}
    >
      {LeadingIcon ? (
        <span className="leading-icon">
          <LeadingIcon weight={leadingIconWeight ?? "regular"} />
        </span>
      ) : undefined}
      <span className="content">{title}</span>
      {TrailingIcon ? (
        <span className="trailing-icon">{TrailingIcon}</span>
      ) : undefined}
    </button>
  );
};
