// Only compile the trusted, repository-authored pilot code. Never import user drafts here.
import { mkdtempSync, writeFileSync, rmSync } from "node:fs"
import { execFileSync } from "node:child_process"
import { join } from "node:path"
import { tmpdir } from "node:os"
import { pilots } from "./pilots.mjs"
import { program } from "./sources.mjs"
const dir = mkdtempSync(join(tmpdir(), "funcs-pilot-"))
try {
  const cs = [],
    tests = []
  for (const p of pilots) {
    if (p.setup) cs.push(p.setup)
    for (const [i, s] of p.solutions.entries()) {
      const name = "Test" + p.title + i
      cs.push("class " + name + " { public " + program(p, s) + " }")
      for (const c of p.cases) {
        const actual = name + "." + p.title + "(" + c.input + ")"
        const expected = c.expected
        if (p.id === "doubled") {
          tests.push(`{ var input=${c.input}; var original=input.ToArray(); var output=${name}.Doubled(input);
if(ReferenceEquals(output,input)||!input.SequenceEqual(original)||!output.SequenceEqual(new int[] {${expected.slice(1, -1)}}))throw new Exception("${c.id}"); }`)
        } else tests.push(`if(${actual}!=${expected})throw new Exception("${c.id}");`)
      }
    }
  }
  writeFileSync(join(dir, "Program.cs"), tests.join("\n") + "\n" + cs.join("\n"))
  writeFileSync(
    join(dir, "Verify.csproj"),
    '<Project Sdk="Microsoft.NET.Sdk"><PropertyGroup><OutputType>Exe</OutputType><TargetFramework>net9.0</TargetFramework><ImplicitUsings>enable</ImplicitUsings><Nullable>enable</Nullable><NuGetAudit>false</NuGetAudit><UseSharedCompilation>false</UseSharedCompilation></PropertyGroup></Project>',
  )
  writeFileSync(
    join(dir, "NuGet.Config"),
    "<configuration><packageSources><clear/></packageSources></configuration>",
  )
  execFileSync("dotnet", ["run", "--project", join(dir, "Verify.csproj")], {
    cwd: dir,
    stdio: "inherit",
    env: {
      ...process.env,
      DOTNET_CLI_HOME: dir,
      DOTNET_NOLOGO: "1",
      DOTNET_CLI_TELEMETRY_OPTOUT: "1",
    },
  })
  console.log(
    tests.length +
      " C# case checks passed across " +
      pilots.flatMap((p) => p.solutions).length +
      " solutions.",
  )
} finally {
  rmSync(dir, { recursive: true, force: true })
}
