import { ButtonItem, PanelSection, PanelSectionRow } from "@decky/ui";
import { callable, definePlugin, toaster } from "@decky/api";
import { FaStar } from "react-icons/fa";

const hello = callable<[], string>("hello");

export default definePlugin(() => ({
  name: "My Plugin",
  titleView: <div>My Plugin</div>,
  content: (
    <PanelSection title="My Plugin">
      <PanelSectionRow>
        <ButtonItem layout="below" onClick={async () => toaster.toast({ title: "My Plugin", body: await hello() })}>
          Say hello
        </ButtonItem>
      </PanelSectionRow>
    </PanelSection>
  ),
  icon: <FaStar />,
  onDismount() {},
}));
