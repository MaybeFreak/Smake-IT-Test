import z from "zod";

export const colorSchema = z.object({
  name: z.string(),
  color: z.string().regex(/^#([0-9A-Fa-f]{3}){1,2}$/),
  price: z.number().min(0),
});

export type Color = z.infer<typeof colorSchema>;

export const colorsGetSchema = z.array(colorSchema);

export type ColorsGetResponse = z.infer<typeof colorsGetSchema>;

export const motivesSchema = z.object({
  name: z.string(),
  img: z.url(),
  price: z.number().min(0),
});

export type Motive = z.infer<typeof motivesSchema>;

export const motivesGetSchema = z.array(motivesSchema);

export type MotivesGetResponse = z.infer<typeof motivesGetSchema>;

export const orderErrorResSchema = z.object({
  statusText: z.string(),
  message: z.string(),
  errors: z
    .object({
      name: z.array(z.string()),
      address: z.array(z.string()),
    })
    .partial(),
});

export type OrderErrorResponse = z.infer<typeof orderErrorResSchema>;
