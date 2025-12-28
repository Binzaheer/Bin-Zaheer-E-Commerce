export async function GET() {
  return Response.json([
    { name: "Founder & CEO", role: "Leadership", image: "/team1.png" },
    { name: "Manager", role: "Operations", image: "/team2.png" },
    { name: "Support Lead", role: "Customer Care", image: "/team3.png" },
  ]);
}
