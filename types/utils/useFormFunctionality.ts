export type BaseFormField = {
  /*
  label and placeholder could be replaced with a i18n key for the input field instead, 
  this way texts could be managed in a separate i18n file instead of in code
  */
  label: string;
  placeholder?: string;
  type: HTMLInputElement["type"];
};

export type FormField = BaseFormField & {
  touched: boolean;
  value: any;
  error: string | null;
};
