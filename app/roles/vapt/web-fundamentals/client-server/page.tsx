import { WebModulePage } from "../_components";
import { webModuleMap } from "../_content";

export default function ClientServerPage() {
  return <WebModulePage module={webModuleMap["client-server"]} />;
}
