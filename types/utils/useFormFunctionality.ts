export type BaseFormField = {
  name: string;
  label: string;
  placeholder: string;
  type: string;
  validator?: (value: any) => boolean;
};

export type FormField = BaseFormField & {
  touched: boolean;
  value: any;
  error: string | null;
};

export type FormFields = FormField[];
