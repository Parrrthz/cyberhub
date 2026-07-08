import { HttpModulePage } from "../_components";
import { httpModuleMap } from "../_content";

export default function StatusCodesPage() {
  return <HttpModulePage module={httpModuleMap["status-codes"]} />;
}
