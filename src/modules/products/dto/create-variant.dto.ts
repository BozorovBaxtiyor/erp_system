export class CreateVariantDto {
  name: string;
  attributes: Record<string, string>;
  sku?: string;
}
