import { PrismaClient } from "@prisma/client";
import data from "../src/data/businesses.json";

const prisma = new PrismaClient();
async function main() {
  const categories = data.categories;
  let types = 0;
  for (const [order, category] of categories.entries()) {
    const result = await prisma.category.upsert({
      where: { slug: category.slug },
      create: { slug: category.slug, name: category.name, description: category.description || "", icon: category.icon, color: category.color, order },
      update: { name: category.name, description: category.description || "", icon: category.icon, color: category.color, order },
    });
    for (const sub of category.subcategories) {
      await prisma.subcategory.upsert({
        where: { slug: sub.slug },
        create: { slug: sub.slug, name: sub.name, description: "", categoryId: result.id },
        update: { name: sub.name, categoryId: result.id },
      });
      types++;
    }
  }
  console.log(JSON.stringify({ categories: categories.length, serviceTypes: types }));
}
main().catch(() => { console.error("Taxonomy import failed."); process.exitCode = 1; }).finally(() => prisma.$disconnect());
