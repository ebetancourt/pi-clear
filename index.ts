import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

export default function (pi: ExtensionAPI) {
  pi.registerCommand("clear", {
    description: "Clear pi session (alias for /new)",
    handler: async (_args, ctx) => {
      ctx.newSession();
    },
  });
}
