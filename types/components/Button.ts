type BasicButtonProps = {
  size?: "small" | "medium" | "large";
};

type LinkButtonProps = {
  to: string;
  onClick?: never;
};

type ActionButtonProps = {
  onClick: () => void;
  to?: never;
};

export type ButtonProps = BasicButtonProps &
  (ActionButtonProps | LinkButtonProps);
