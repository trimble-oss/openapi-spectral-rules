const { linterForRule } = require("./utils");

let linter;

beforeAll(async () => {
  linter = await linterForRule("tas-api-server-url-invalid");
  return linter;
});

test("tas-api-server-url-invalid accepts standard server URLs", () => {
  const oasDoc = {
    openapi: "3.0.0",
    servers: [
      { url: "https://cloud.api.trimble.com/product/profiles/v1" },
      { url: "https://cloud.stage.api.trimblecloud.com/product/profiles/v2" },
      { url: "https://uk.api.trimble.com/product/profiles/v3/" },
      { url: "https://eu-az.api.trimble.com/product/profile/v22" },
      { url: "https://api.trimble.com/domain/service/v1" },
    ],
  };

  return linter.run(oasDoc).then((results) => {
    expect(results).toHaveLength(0);
  });
});

test.each([
  ["http scheme", "http://cloud.api.trimble.com/product/profiles/v1"],
  ["environment suffix on version", "https://cloud.stage.api.trimblecloud.com/product/profiles/v1-qa"],
  ["minor version", "https://cloud.api.trimble.com/product/profiles/v1.0"],
  ["path after version", "https://cloud.api.trimble.com/product/profiles/v1/users"],
  ["missing service segment", "https://cloud.api.trimble.com/profiles/v1"],
  ["non-Trimble domain", "https://cloud.api.example.com/product/profiles/v1"],
])("tas-api-server-url-invalid rejects %s", (name, url) => {
  const oasDoc = {
    openapi: "3.0.0",
    servers: [{ url }],
  };

  return linter.run(oasDoc).then((results) => {
    expect(results).toHaveLength(1);
    expect(results[0].message).toBe("All API URLs should follow Cloud URl Structure summary");
  });
});
