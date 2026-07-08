import { HttpModulePage } from "../_components";
import { httpModuleMap } from "../_content";

export default function CertificatesPage() {
  return <HttpModulePage module={httpModuleMap.certificates} />;
}
