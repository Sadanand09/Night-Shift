import type { ComponentProps } from "react";

type IconProps = ComponentProps<"svg">;

function Icon({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      {children}
    </svg>
  );
}

export const CloseIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Icon>
);

export const ChevronRightIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M9 5l7 7-7 7" />
  </Icon>
);

export const ReturnIcon = (props: IconProps) => (
  <Icon strokeWidth={2.4} {...props}>
    <path d="M20 6v6a2 2 0 0 1-2 2H5M9 10l-4 4 4 4" />
  </Icon>
);

export const CheckIcon = (props: IconProps) => (
  <Icon strokeWidth={4} {...props}>
    <path d="M5.5 12.5l4.5 4.5 8.5-10" />
  </Icon>
);

export const MoonIcon = (props: IconProps) => (
  <Icon fill="currentColor" stroke="none" {...props}>
    <path d="M8 1.5A10.5 10.5 0 1 1 4 21.3 10.8 10.8 0 0 0 8 1.5Z" />
  </Icon>
);
