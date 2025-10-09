import { _ZodType } from "zod";

export default async function useFetchWithValidation<T>(
  url: string,
  schema: _ZodType
) {
  const { data, error } = await useFetch(url);

  const parsedData = schema.safeParse(data.value);

  let validatedData = null;
  if (!parsedData.success) {
    console.log(parsedData.data);
    error.value = new Error("Data validation failed");
    return {
      data: null,
      error,
    };
  } else {
    validatedData = parsedData.data as T;
  }

  return {
    data: validatedData,
    error,
  };
}
