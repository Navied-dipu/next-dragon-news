import { redirect } from "next/navigation";
const redirect_id = "01";
export default async function Home() {
  redirect(`/category/${redirect_id}`);
}
