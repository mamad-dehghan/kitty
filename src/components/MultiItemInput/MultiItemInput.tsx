import { X } from "@phosphor-icons/react";
import classNames from "classnames";
import {
  type ChangeEvent,
  type FocusEvent,
  forwardRef,
  type KeyboardEvent,
  type MouseEvent,
  useCallback,
  useMemo,
  useRef,
  useState,
} from "react";
import { colorOptions, fillOptions } from "../../providers/Theme/types";
import { fillClass, variantClasses } from "../../providers/Theme/variants";
import { FilterChip } from "../Chip";
import { type IInputProps } from "../Input/Input";
import "./MultiItemInput.scss";
import { commitDraft, parseTags, serializeTags } from "./tags";

export interface IMultiItemInputProps
  extends Omit<
    IInputProps,
    "onKeyDown" | "onChange" | "value" | "defaultValue"
  > {
  onChange: (value: string) => void;
  /** Comma/space separated committed tags. */
  value: string;
  /** Max height of the tag field; it scrolls past this. @default "10rem" */
  maxHeight?: number | string;
}

export const MultiItemInput = forwardRef<
  HTMLInputElement,
  IMultiItemInputProps
>(
  (
    {
      onChange,
      value,
      maxHeight = "10rem",
      id,
      label,
      supportText = "Use 'Space' or ',' for separating tags",
      hasError = false,
      colorMode = colorOptions.primary,
      fill = fillOptions.fill,
      fullWidth,
      disabled,
      iconStart,
      iconEnd,
      className,
      name,
      onBlur,
      placeholder = "",
      ...others
    },
    ref,
  ) => {
    const tags = useMemo(() => parseTags(value), [value]);
    const [draft, setDraft] = useState("");
    const inputRef = useRef<HTMLInputElement | null>(null);

    const setInputRef = useCallback(
      (node: HTMLInputElement | null) => {
        inputRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      [ref],
    );

    // Clicks anywhere in the field focus the input, except on chips.
    const handleFieldClick = useCallback((event: MouseEvent<HTMLDivElement>) => {
      if ((event.target as HTMLElement).closest("button")) return;
      inputRef.current?.focus();
    }, []);

    const handleChange = useCallback(
      (event: ChangeEvent<HTMLInputElement>) => {
        const next = commitDraft(tags, event.target.value);
        setDraft(next.draft);
        if (next.tags.length !== tags.length) {
          onChange(serializeTags(next.tags));
        }
      },
      [tags, onChange],
    );

    const finalizeDraft = useCallback(() => {
      const added = parseTags(draft);
      if (added.length) onChange(serializeTags([...tags, ...added]));
      setDraft("");
    }, [draft, tags, onChange]);

    const handleKeyDown = useCallback(
      (event: KeyboardEvent<HTMLInputElement>) => {
        // Enter during IME composition confirms a candidate, not a tag.
        if (event.nativeEvent.isComposing) return;
        if (event.key === "Enter") {
          event.preventDefault();
          finalizeDraft();
        } else if (event.key === "Backspace" && draft === "" && tags.length) {
          event.preventDefault();
          onChange(serializeTags(tags.slice(0, -1)));
        }
      },
      [draft, tags, onChange, finalizeDraft],
    );

    const handleBlur = useCallback(
      (event: FocusEvent<HTMLInputElement>) => {
        finalizeDraft();
        onBlur?.(event);
      },
      [finalizeDraft, onBlur],
    );

    const removeTag = useCallback(
      (index: number) => {
        onChange(serializeTags(tags.filter((_, i) => i !== index)));
      },
      [tags, onChange],
    );

    return (
      <div
        className={classNames(
          "input--outer-wrapper",
          "tags-input",
          variantClasses({ colorMode, fill }),
          fullWidth && "full-width",
          disabled && "disabled",
          className,
        )}
        data-has-error={hasError ? "true" : "false"}
      >
        <span className="helper-text">{supportText}</span>
        <div
          className={classNames(
            "input--inner-wrapper",
            variantClasses({ colorMode, fill }),
            fullWidth && "full-width",
            disabled && "disabled",
          )}
          data-filled={tags.length > 0 || draft !== "" ? "true" : "false"}
        >
          {iconStart ? (
            <span className="input-icon start-icon">{iconStart}</span>
          ) : undefined}
          <div className="tags-input--field" onClick={handleFieldClick}>
            <div className="tags-input--scroll" style={{ maxHeight }}>
              {tags.map((tag, index) => (
                <FilterChip
                  key={`${tag}-${index}`}
                  type="button"
                  Icon={X}
                  enable
                  fill={fillOptions.outline}
                  disabled={disabled}
                  aria-label={`Remove ${tag}`}
                  onClick={() => removeTag(index)}
                >
                  {tag}
                </FilterChip>
              ))}
              <input
                {...others}
                ref={setInputRef}
                id={id}
                className={classNames("input", fillClass(fill))}
                value={draft}
                placeholder={placeholder}
                disabled={disabled}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                onBlur={handleBlur}
              />
            </div>
          </div>
          {iconEnd ? (
            <span className="input-icon end-icon">{iconEnd}</span>
          ) : undefined}
          {label ? (
            <label htmlFor={id} className="input--label">
              {label}
            </label>
          ) : undefined}
        </div>
        {name ? (
          <input
            type="hidden"
            name={name}
            value={serializeTags(tags)}
            disabled={disabled}
          />
        ) : undefined}
      </div>
    );
  },
);
