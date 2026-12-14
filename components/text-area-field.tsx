"use client";

import { useState } from "react";
import { characterCount } from "@/lib/validation";

type Props = {
  id: string;
  name: string;
  label: string;
  defaultValue: string;
  max: number;
  error?: string;
  placeholder?: string;
  autoFocus?: boolean;
};

/**
 * A labelled text area with a live "count/max" counter. There's deliberately no
 * maxLength or required attribute: the server checks the text and its message
 * is shown here.
 */
export function TextAreaField({ id, name, label, defaultValue, max, error, placeholder, autoFocus }: Props) {
  const [count, setCount] = useState(() => characterCount(defaultValue));
  const countId = `${id}-count`;
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor={id} className="font-medium">
          {label}
        </label>
        <span id={countId} className={count > max ? "text-sm text-red-700" : "text-sm text-black/50"}>
          {count}/{max}
        </span>
      </div>
      <textarea
        id={id}
        name={name}
        rows={3}
        defaultValue={defaultValue}
        placeholder={placeholder}
        autoFocus={autoFocus}
        onChange={(event) => setCount(characterCount(event.target.value))}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${errorId} ${countId}` : countId}
        className="min-h-24 rounded-md border border-black/20 bg-white px-3 py-2"
      />
      {error && (
        <p id={errorId} role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
