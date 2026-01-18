import "dotenv/config";

async function main() {
  console.log("Seeding database...");
  // Add seed data here as needed
  console.log("Seeding complete!");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
