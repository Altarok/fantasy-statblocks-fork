import {App, type MarkdownPostProcessorContext, parseYaml} from "obsidian";
import {type StatblockParameters} from "../index";

export class FrontMatterMonster {
    name?: string = undefined;
    image?: string = undefined;
    size?: string = undefined;
    type?: string = undefined;
    subtype?: string = undefined;
    alignment?: string = undefined;
    ac?: string = undefined;
    speed?: string = undefined;
    cr?: string = undefined;
}

/**
 * @param source code block content
 * @param ctx
 * @param app
 */
export function getStatBlockParameters(source: string, ctx: MarkdownPostProcessorContext, app: App): StatblockParameters {

    let params: StatblockParameters = parseYaml(source)
    let frontMatterParams: FrontMatterMonster = parseFrontMatter(ctx, app)

    mergeParams(params, frontMatterParams)
    return params
}


function parseFrontMatter(ctx: MarkdownPostProcessorContext, app: App): FrontMatterMonster {
    const frontmatter = app.metadataCache.getCache(ctx.sourcePath)?.frontmatter
    if (!frontmatter) return {}
    else console.log("Frontmatter data:", frontmatter)

    const monster = new FrontMatterMonster()
    const matchingKeys = Object.keys(monster) as (keyof FrontMatterMonster)[]

    for (const key of matchingKeys) {
        if (key in frontmatter && frontmatter[key] !== null) {
            monster[key] = frontmatter[key]
        }
    }

    return monster;
}

function mergeParams(params: StatblockParameters, frontMatterParams: FrontMatterMonster) {

    // Extract defined properties from the FrontMatterMonster class instance
    const monsterKeys = Object.keys(new FrontMatterMonster()) as (keyof FrontMatterMonster)[]

    const isNullish = (x: any) => x === undefined || x === null

    for (const key of monsterKeys) {
        const fmValue = frontMatterParams[key]

        if (isNullish(fmValue)) continue
        if (typeof fmValue !== "string") continue

        const paramValue = params[key]

        if (!isNullish(paramValue)) continue

        (params as Record<string, unknown>)[key] = fmValue
    }
}
