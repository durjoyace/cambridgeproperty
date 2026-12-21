import { renderToPipeableStream } from "react-dom/server";
import { PassThrough } from "node:stream";
import { StaticRouter } from "react-router-dom";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import App from "./App";

export async function render(path: string) {
  const context: { helmet?: HelmetServerState } = {};
  const body = await new Promise<string>((resolve, reject) => {
    const output = new PassThrough();
    let html = "";
    output.setEncoding("utf8");
    output.on("data", chunk => { html += chunk; });
    output.on("error", reject);
    output.on("end", () => resolve(html));
    const stream = renderToPipeableStream(
      <HelmetProvider context={context}><StaticRouter location={path}><App /></StaticRouter></HelmetProvider>,
      { onAllReady: () => stream.pipe(output), onError: reject }
    );
  });
  const { title, meta, link, script } = context.helmet!;
  return { body, head: [title, meta, link, script].join("\n") };
}
