import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace"
import OverviewVisual from './OverviewVisual'
import edgeCaseData from "./edgeCaseData.json"
import IndexedSequence from "../../components/shared/IndexedSequence";
import { code, python, parseInput, buildTrace } from "./algorithm";

const definition = {
  phases: [
    { id: "setup", label: "Setup", description: "Read the grid size and start every column width at 0." },
    { id: "row", label: "Row", description: "Move to the next row." },
    { id: "cell", label: "Cell", description: "Measure the text length of one cell." },
    { id: "update", label: "Update", description: "Keep the longer of the stored width and this length." },
    { id: "done", label: "Result", description: "Return one width per column." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Grid JSON (e.g. {"grid": [[-15,1,3],[15,7,12],[5,6,-2]]})',
  url: "https://leetcode.com/problems/find-the-width-of-columns-of-a-grid/",
  complexity: "O(m * n) time and O(n) space for an m x n grid. Both dimensions are at most 100.",
  question: "Given a grid of integers, find the width of each column, where the width is the longest string representation of a value in that column.",
  approaches: [
    { name: "Track the maximum length per column", intuition: "Convert each cell to text and keep the longest length seen in each column.", time: "O(mn)", space: "O(n)" },
  ],
  examples: [
    { label: "Example 1", input: '{"grid": [[1],[22],[333]]}' },
    { label: "Example 2", input: '{"grid": [[-15,1,3],[15,7,12],[5,6,-2]]}' },
    { label: 'Single cell', input: '{"grid":[[1]]}' },
    { label: 'Equal cells', input: '{"grid":[[4,4],[4,4]]}' },
    { label: 'Value limits', input: '{"grid":[[1000000000,-1000000000],[-1000000000,1000000000]]}' },
    { label: 'Long run: twenty by twenty', input: '{"grid":[[617847,702127,-792774,-339525,736738,-804251,-329226,266242,-870021,51277,559565,773045,-39872,150786,-141812,485400,-133107,-362600,600074,457871],[282371,271637,-959756,644477,-813913,-377284,-5343,146135,43748,790555,-704589,-947702,579951,-790846,513319,-617005,693749,922209,-991139,185043],[-53105,-158853,873263,-371522,670289,49683,-716312,26028,-7632,-470168,-933891,-668448,-800227,267523,203301,-754261,485753,207017,-582351,-87785],[-388581,-589343,-328571,612480,154490,476650,-392429,-94079,906137,269110,-198044,-389194,-180404,-674109,858432,-891517,277757,-508175,861289,-360613],[-724057,15019,-495553,-403519,603840,-131235,896603,-214186,854757,-991613,537803,855209,439419,384260,-486438,6079,69761,776634,-729924,-633441],[940468,-415471,-662535,580483,88041,295732,-779515,630856,-231475,-252335,308501,-865538,-940759,-557372,168693,-131177,-138235,61442,-321136,-906269],[604992,-845961,135632,-435516,-427758,722699,509517,510749,-282855,486943,-955653,-586284,-320936,500997,823824,766419,-346231,-653750,-877497,820904],[269516,723550,-31350,548486,21592,-850335,-201452,390642,630914,-773780,815046,658119,298887,-440635,513806,629163,-554227,631059,-468709,548076],[-65960,293060,-198332,-467513,-494207,541781,122431,270535,579534,-34502,-449108,937373,918710,617734,-831064,-473242,272629,-84133,-59921,-759604],[-401436,-137430,599835,516489,989995,968748,-588538,150428,-506698,704776,-678410,-783374,-461468,-323898,-175933,-610498,64633,-799325,-616282,967569],[-736912,-567920,432853,-499510,-560656,-604286,-264655,30321,-558078,-555947,57437,461029,158355,734471,479198,287098,-143363,485484,-207494,694741],[927613,-998410,265871,484492,923546,-177319,-975624,-89786,355691,183331,-171865,740283,778178,-207161,169180,149842,-351359,-229708,201294,421913],[592137,571101,-935963,-531507,407747,-785204,-651741,-209893,304311,922609,563982,-980464,-602000,851208,824311,-952563,-559355,-944900,610082,149085],[256661,140611,897056,452495,857097,-358237,637291,-330000,-781921,-338114,334680,263939,17823,-90424,-520559,910182,-767351,339909,53721,-123743],[-78815,-289879,730074,-563504,341298,68730,-73678,-450107,-833301,401164,-929474,543193,637646,967945,134572,-192223,59505,-375283,462509,-396571],[-414291,314483,563092,420498,-174501,495697,250205,-570214,80468,175293,-193627,822447,-742532,26313,789703,-329479,-148491,909526,871297,-669399],[-749767,-116007,-638742,-595501,274849,-112188,-460764,-690321,29088,914571,-422929,66849,-122709,49830,479685,-466735,-356487,194334,314936,-942227],[914758,-546497,-805724,388501,-240950,314779,-136881,154721,942857,-346152,312918,346103,497114,-891802,-865185,430861,-564483,-520858,723724,-249906],[579282,-976987,-972706,407354,-756749,741746,-847850,34614,891477,393126,83616,625357,-883064,166567,-210054,293605,-772479,763951,-867489,-522734],[243806,592524,-174539,-608645,-307399,-831288,-523967,-85493,-194755,-867597,819463,-130241,-263241,-775065,445077,-808800,-980475,48759,576151,-795562]]}' },
  ],
};

const renderVisual = ({ run, step }) => (
        <>
          <IndexedSequence
            label="Column widths so far"
            length={run.input.grid[0].length}
            valueAt={index => step.widths[index]}
            active={step.c ?? -1}
            roleAt={index => (step.phase === "update" && index === step.c && step.changed ? "grew" : "")}
          />
          {step.phase === "cell" && (
            <p>Cell [{step.r}][{step.c}] = {step.text} (length {step.length})</p>
          )}
        </>
      )

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function FindTheWidthOfColumnsOfAGrid() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.explanation}</p>}
    />
  );
}
