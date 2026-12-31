import { mount, unmount } from "svelte";
import type {
  MeshPluginUiConfigMountContext,
  MeshPluginUiHost,
  MeshPluginUiMountContext,
  MeshPluginUiRegistration,
} from "./host-contract";
import DistillPage from "./DistillPage.svelte";
import GuardrailsSection from "./GuardrailsSection.svelte";

export async function registerMeshPluginUi(_host: MeshPluginUiHost): Promise<MeshPluginUiRegistration> {
  return {
    pages: {
      jobs: ({ element, host, page }: MeshPluginUiMountContext) => {
        const app = mount(DistillPage, {
          target: element,
          props: { host, page },
        });
        return { unmount: () => unmount(app) };
      },
    },
    configSections: {
      guardrails: ({ element, host, section }: MeshPluginUiConfigMountContext) => {
        const app = mount(GuardrailsSection, {
          target: element,
          props: { host, section },
        });
        return { unmount: () => unmount(app) };
      },
    },
  };
}
