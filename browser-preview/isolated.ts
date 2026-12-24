// Browser-only English copy for this fixture. No app context or services.
const labels = {title:'Agentic task insights',running:'Running',done:'Done',failed:'Failed',close:'Close',step:'Step',turn:'turn',turns:'turns',viewProcessing:'View settled process',processSourceTitle:'Agent process · Settled sample',stepsHeading:'Steps',subagentsHeading:'Subagents',sourcesHeading:'Sample sources · External links',viewProcessSource:'View process'};
export const useT=()=>({t:(key:string,fallback?:string)=>labels[key.split('.').pop()!] ?? fallback ?? key});
// Never reached by the fixed sample data; fail explicitly if inputs change.
function unsupported():never { throw Error('This feature is outside the sample preview'); }
export {unsupported as default, unsupported as BubbleMarkdown, unsupported as ProcessingTranscriptView, unsupported as WorkerThreadRefCard};
