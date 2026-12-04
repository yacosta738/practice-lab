export const CERTIFICATION_IDS = ["ccdv-f", "ccdv-p", "ccao-f", "ccar-f", "ccar-p"] as const;
export type CertificationId = (typeof CERTIFICATION_IDS)[number];

export const MERMAID_DIAGRAM_TYPES = [
	"mindmap",
	"flowchart",
	"sequence",
	"state",
	"architecture",
	"c4",
	"class",
	"entity-relationship",
	"quadrant",
	"block",
	"timeline",
	"sankey",
	"pie",
	"xy-chart",
	"gantt",
	"git-graph",
	"kanban",
	"requirement",
	"user-journey",
	"radar",
	"treemap",
	"venn",
	"ishikawa",
] as const;

export type MermaidDiagramType = (typeof MERMAID_DIAGRAM_TYPES)[number];
export type LearningDiagramDifficulty = "beginner" | "intermediate" | "advanced";

export interface LearningSource {
	id: string;
	title: string;
	url: string;
}

export interface LearningActiveRecall {
	scenario: string;
	question: string;
	answer: string;
	reasoning: string;
}

export interface LearningDiagram {
	id: string;
	title: string;
	description: string;
	imageWidth: number;
	imageHeight: number;
	notePath: string;
	learningObjectives: readonly string[];
	textAlternative: string;
	activeRecall: LearningActiveRecall;
	certifications: readonly CertificationId[];
	domains: readonly string[];
	concepts: readonly string[];
	type: MermaidDiagramType;
	difficulty: LearningDiagramDifficulty;
	definition: string;
	sourceRefs: readonly string[];
	keyTakeaways: readonly string[];
	commonMistakes: readonly string[];
	relatedDiagrams: readonly string[];
}

export const LEARNING_SOURCES: readonly LearningSource[] = [
	{
		id: "anthropic-sdk-runtime",
		title: "Anthropic SDKs, CLI, and libraries overview",
		url: "https://platform.claude.com/docs/en/cli-sdks-libraries/overview",
	},
	{
		id: "anthropic-managed-agents",
		title: "Claude Managed Agents overview",
		url: "https://platform.claude.com/docs/en/managed-agents/overview",
	},
	{
		id: "anthropic-managed-agent-security-risks",
		title: "Claude Managed Agents security risks and sandbox boundaries",
		url: "https://platform.claude.com/docs/en/managed-agents/secure-deployment-risks",
	},
	{
		id: "anthropic-streaming",
		title: "Streaming Messages API responses",
		url: "https://platform.claude.com/docs/en/build-with-claude/streaming",
	},
	{
		id: "anthropic-stop-reasons",
		title: "Handling Messages API stop reasons",
		url: "https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons",
	},
	{
		id: "mcp-transports-2026-07-28",
		title: "MCP Specification 2026-07-28: Transports",
		url: "https://modelcontextprotocol.io/specification/2026-07-28/basic/transports",
	},
	{
		id: "mcp-authorization-2026-07-28",
		title: "MCP Specification 2026-07-28: Authorization",
		url: "https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization",
	},
];

export const LEARNING_DIAGRAMS: readonly LearningDiagram[] = [
	{
		id: "ccdv-f-agent-runtime-choices",
		title: "Árbol para elegir un runtime de agente",
		description:
			"Compara control del bucle, obligaciones operativas y límites de datos y despliegue; la elección depende del contexto.",
		imageWidth: 697,
		imageHeight: 1952,
		notePath: "ccdv-f/01-agents-and-workflows/agent-sdk-and-deployment-choices",
		learningObjectives: ["1.2"],
		textAlternative:
			"La primera pregunta es quién debe controlar el bucle. Si el equipo necesita implementar y controlar cada paso, el árbol conduce a Messages API con un bucle propio: el equipo opera herramientas, estado, reintentos, runtime, secretos y límites de datos. Si el equipo quiere abstracciones de agente pero conserva la operación del proceso, conduce a Claude Agent SDK; el equipo sigue definiendo despliegue, persistencia, credenciales y acceso a datos. Si el equipo no quiere operar el harness, debe comprobar primero si Managed Agents satisface sus requisitos de entorno y datos. Managed Agents administra el harness, mientras el equipo configura herramientas y políticas y valida acceso, retención y ubicación. En modalidad self-hosted, el equipo conserva responsabilidades sobre la infraestructura de ese entorno. Ninguna opción es universalmente mejor ni garantiza cumplimiento por sí sola.",
		activeRecall: {
			scenario:
				"Un equipo necesita controlar el bucle, los reintentos, las credenciales y la salida de red, y acepta operar el proceso en su propia infraestructura.",
			question:
				"¿Qué opción cumple primero el requisito de controlar el bucle, y qué responsabilidad conserva el equipo si elige Claude Agent SDK?",
			answer:
				"Messages API con un bucle propio da al equipo control directo del ciclo. Con Claude Agent SDK, el equipo conserva la operación del proceso, el despliegue, los secretos y los límites de datos.",
			reasoning:
				"Managed Agents puede trasladar la operación a la infraestructura administrada o usarse con modalidad self-hosted; en ambos casos se deben evaluar herramientas, políticas y límites de datos. El SDK no convierte automáticamente el proceso en un servicio administrado, y ninguna opción demuestra cumplimiento sin validar el entorno concreto.",
		},
		certifications: ["ccdv-f"],
		domains: ["D1"],
		concepts: ["messages-api", "agent-sdk", "managed-agents", "operational-ownership"],
		type: "flowchart",
		difficulty: "intermediate",
		definition: `flowchart TD
  needs["Define control, observabilidad, persistencia, datos y despliegue"]
  ownLoop{"¿El equipo debe implementar y controlar el bucle?"}
  ownProcess{"¿El equipo operará el proceso del agente?"}
  managedFit{"¿Managed Agents cumple las restricciones de entorno y datos?"}
  api["Messages API + bucle propio<br/>El equipo opera bucle, herramientas, estado, reintentos, runtime, secretos y límites de datos"]
  sdk["Claude Agent SDK + runtime del equipo<br/>El SDK aporta abstracciones; el equipo opera proceso, despliegue, credenciales y acceso a datos"]
  managed["Managed Agents<br/>Anthropic administra el harness; el equipo configura herramientas y políticas y valida el entorno cloud o self-hosted"]
  revisit["Revisar requisitos y controles antes de elegir; la modalidad self-hosted conserva obligaciones de infraestructura"]
  compare["Comparar capacidades, controles y carga operativa; ninguna opción es universal"]
  needs --> ownLoop
  ownLoop -- "sí" --> api
  ownLoop -- "no" --> ownProcess
  ownProcess -- "sí" --> sdk
  ownProcess -- "no" --> managedFit
  managedFit -- "sí" --> managed
  managedFit -- "no / no se ha verificado" --> revisit
  api --> compare
  sdk --> compare
  managed --> compare
  revisit --> compare`,
		sourceRefs: ["anthropic-sdk-runtime", "anthropic-managed-agents"],
		keyTakeaways: [
			"Messages API deja al equipo construir y operar el bucle del agente.",
			"Claude Agent SDK aporta una abstracción, pero un runtime operado por el equipo sigue requiriendo despliegue, políticas y controles propios.",
			"Managed Agents puede trasladar la operación del runtime; la modalidad self-hosted conserva obligaciones operativas y ninguna elimina controles de datos.",
		],
		commonMistakes: [
			"Tratar la API, el SDK y un runtime administrado como tres niveles de garantía de seguridad.",
			"Asumir que hospedaje administrado garantiza residencia, retención o cumplimiento.",
			"Asumir que el SDK opera automáticamente la infraestructura del equipo.",
		],
		relatedDiagrams: [],
	},
	{
		id: "ccdv-f-trust-boundary-action-cycle",
		title: "De entrada no confiable a acción externa",
		description:
			"La política determinista autoriza parámetros concretos antes del efecto externo; la aprobación humana se aplica cuando la política la exige.",
		imageWidth: 2711,
		imageHeight: 376,
		notePath: "ccdv-f/07-security-and-safety/security-and-safety-workshop",
		learningObjectives: ["7.1", "7.2"],
		textAlternative:
			"Una solicitud y el contenido recuperado se consideran entrada no confiable. El modelo propone una acción con parámetros, pero no la autoriza. Un control determinista valida identidad, alcance y parámetros; si deniega, registra la decisión y termina antes de contactar un servicio externo. Si una regla exige aprobación humana, se muestran la acción y sus parámetros exactos; un rechazo también bloquea antes del servicio. Solo una acción autorizada y, cuando corresponda, aprobada llega al servicio externo. Después se valida el resultado antes de devolverlo.",
		activeRecall: {
			scenario:
				"Un documento recuperado intenta cambiar el destinatario de un borrador y enviar información a una dirección nueva. La política no autoriza ese destinatario.",
			question:
				"¿Qué debe pasar antes de llamar al servicio de envío, y dónde se detiene la ruta denegada?",
			answer:
				"El control determinista deniega el destinatario y bloquea la solicitud antes de cualquier llamada al servicio externo. Si la acción autorizada requiere aprobación, primero se presenta el destinatario y el contenido exactos; sin aprobación tampoco se ejecuta.",
			reasoning:
				"La propuesta del modelo no es permiso. La autorización se calcula con datos confiables y parámetros concretos antes del efecto, mientras la validación posterior comprueba el resultado de una acción permitida, pero no puede revertir un envío no autorizado.",
		},
		certifications: ["ccdv-f"],
		domains: ["D7"],
		concepts: ["untrusted-input", "authorization", "human-approval", "external-side-effects"],
		type: "flowchart",
		difficulty: "intermediate",
		definition: `flowchart LR
  subgraph untrusted["Entrada no confiable"]
    request["Solicitud del usuario"]
    retrieved["Contenido recuperado: datos, no política"]
  end
  request --> model["Modelo propone acción y parámetros"]
  retrieved --> model
  subgraph trusted["Controles confiables antes del efecto"]
    policy["Autorización determinista: identidad, alcance y parámetros"]
    allow{"¿Autorizado?"}
    approvalRule{"¿Requiere aprobación humana?"}
    approval["Mostrar acción y parámetros exactos"]
    approved{"¿Aprobación concedida?"}
    deny["Denegar y registrar; detener aquí"]
    policy --> allow
    allow -- "no" --> deny
    allow -- "sí" --> approvalRule
    approvalRule -- "sí" --> approval --> approved
    approved -- "no" --> deny
  end
  model --> policy
  approvalRule -- "no" --> execute["Ejecutar servicio externo"]
  approved -- "sí" --> execute
  execute --> validate["Validar resultado, alcance y estado"]
  validate --> response["Devolver resultado verificado"]
  deny -. "sin solicitud externa" .-> blocked["Efecto externo bloqueado"]`,
		sourceRefs: ["anthropic-managed-agent-security-risks"],
		keyTakeaways: [
			"La salida del modelo propone una acción; no concede autorización.",
			"La denegación determinista debe ocurrir antes de llamar a un servicio externo.",
			"La aprobación humana, cuando aplica, debe vincularse a la acción y los parámetros exactos.",
			"La validación posterior comprueba el resultado, pero no sustituye la autorización previa.",
		],
		commonMistakes: [
			"Dejar que contenido recuperado cambie políticas, destinatarios o alcance.",
			"Tratar una negativa del modelo o una auditoría posterior como control de autorización.",
			"Contactar el servicio externo antes de resolver autorización y aprobación requeridas.",
		],
		relatedDiagrams: ["ccdv-f-mcp-transports-authorization"],
	},
	{
		id: "ccdv-f-mcp-transports-authorization",
		title: "Transportes MCP y autorización HTTP opcional",
		description:
			"Distingue comunicación local por stdio de Streamable HTTP y delimita OAuth al perfil opcional de autorización HTTP.",
		imageWidth: 2129,
		imageHeight: 693,
		notePath: "ccdv-f/08-tools-and-mcps/mcp-transport-and-authorization",
		learningObjectives: ["8.2", "7.4"],
		textAlternative:
			"Para stdio, el cliente inicia un proceso local y envía mensajes JSON-RPC por stdin/stdout; los diagnósticos van por stderr y no se usa el perfil de autorización HTTP. Para Streamable HTTP, el cliente envía solicitudes al servidor HTTP y recibe JSON o SSE. Si se usa el perfil opcional de autorización HTTP con OAuth, el cliente envía el token de tipo Bearer en el encabezado Authorization. El servidor valida el token y comprueba que esté destinado al recurso correcto, y autoriza cada operación antes de ejecutarla. El servidor rechaza los tokens inválidos y las operaciones no permitidas. Esto no hace de OAuth un requisito de todo MCP.",
		activeRecall: {
			scenario:
				"Una integración local inicia un servidor MCP como subproceso. Otra integración usa un servidor remoto HTTP y habilita el perfil opcional OAuth; el token válido fue emitido para otro recurso.",
			question:
				"¿Qué transporte corresponde a cada integración y debe el servidor HTTP aceptar ese token?",
			answer:
				"La integración local corresponde a stdio; la remota, a Streamable HTTP. No se debe aceptar el token con vínculo/audience de otro recurso: se valida para el recurso destinatario y luego se autoriza la operación concreta.",
			reasoning:
				"El perfil OAuth es opcional y aplica al flujo de autorización HTTP cuando se usa. El transporte por sí solo no concede acceso a una operación, y stdio no adopta ese flujo OAuth HTTP.",
		},
		certifications: ["ccdv-f"],
		domains: ["D8", "D7"],
		concepts: [
			"stdio",
			"streamable-http",
			"oauth-profile",
			"resource-binding",
			"operation-authorization",
		],
		type: "flowchart",
		difficulty: "intermediate",
		definition: `flowchart LR
  client["Cliente MCP"]
  subgraph local["Local: stdio"]
    launch["Cliente inicia subproceso"]
    stdio["JSON-RPC por stdin/stdout; diagnósticos por stderr"]
    localOp["Operación local autorizada por controles del entorno"]
    launch --> stdio --> localOp
  end
  subgraph remote["Remoto: Streamable HTTP"]
    http["HTTP POST; respuesta JSON o SSE"]
    profile{"¿Se usa el perfil opcional de autorización HTTP?"}
    noAuth["Sin OAuth de este perfil; aplicar autorización de operación según política"]
    bearer["Bearer token en Authorization"]
    validate["Validar token y vigencia"]
    binding["Validar resource y audience para este servidor"]
    operation{"¿Operación autorizada?"}
    denied["Rechazar; no ejecutar operación"]
    execute["Ejecutar operación permitida"]
    http --> profile
    profile -- "no" --> noAuth --> operation
    profile -- "sí" --> bearer --> validate --> binding --> operation
    validate -- "inválido" --> denied
    binding -- "recurso incorrecto" --> denied
    operation -- "denegada" --> denied
    operation -- "permitida" --> execute
  end
  client --> launch
  client --> http
  localOp --> result["Resultado al cliente"]
  execute --> result
  denied --> rejected["Sin efecto externo"]`,
		sourceRefs: ["mcp-transports-2026-07-28", "mcp-authorization-2026-07-28"],
		keyTakeaways: [
			"stdio usa un subproceso local y canales stdin/stdout; los diagnósticos pertenecen a stderr.",
			"Streamable HTTP es un transporte de red, no un mecanismo de autorización por sí mismo.",
			"OAuth es opcional en MCP y se aplica aquí solo si se usa el perfil de autorización HTTP.",
			"El token debe validarse para el recurso destinatario y cada operación requiere autorización propia.",
		],
		commonMistakes: [
			"Generalizar OAuth como requisito de todo MCP o aplicarlo a stdio.",
			"Aceptar un token válido emitido para otro recurso o reenviarlo a un servicio upstream.",
			"Tratar una conexión o capacidad negociada como permiso para cualquier operación.",
		],
		relatedDiagrams: ["ccdv-f-trust-boundary-action-cycle"],
	},
];

const ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DIAGRAM_TYPE_SET: ReadonlySet<string> = new Set(MERMAID_DIAGRAM_TYPES);
const CERTIFICATION_ID_SET: ReadonlySet<string> = new Set(CERTIFICATION_IDS);
const DIFFICULTY_SET: ReadonlySet<string> = new Set(["beginner", "intermediate", "advanced"]);

function assertValidId(id: string, label: string): void {
	if (!ID_PATTERN.test(id)) {
		throw new Error(`${label} ID "${id}" must be a lowercase kebab-case identifier.`);
	}
}

function assertUniqueIds<T extends { id: string }>(items: readonly T[], label: string): void {
	const ids = new Set<string>();
	for (const item of items) {
		assertValidId(item.id, label);
		if (ids.has(item.id)) {
			throw new Error(`Duplicate ${label.toLowerCase()} ID "${item.id}".`);
		}
		ids.add(item.id);
	}
}

function assertNonEmpty(value: string, label: string, diagramId: string): void {
	if (value.trim().length === 0) {
		throw new Error(`Diagram "${diagramId}" requires a non-empty ${label}.`);
	}
}

function assertStringList(
	value: unknown,
	label: string,
	diagramId: string,
	requireItems: boolean,
): asserts value is readonly string[] {
	if (!Array.isArray(value) || (requireItems && value.length === 0)) {
		throw new Error(
			`Diagram "${diagramId}" requires ${requireItems ? "at least one " : "a "}${label}.`,
		);
	}
	for (const item of value) {
		if (typeof item !== "string") {
			throw new Error(`Diagram "${diagramId}" requires ${label} to contain text values.`);
		}
		assertNonEmpty(item, label, diagramId);
	}
}

export function validateLearningDiagramRegistry(
	diagrams: readonly LearningDiagram[],
	sources: readonly LearningSource[],
): void {
	assertUniqueIds(sources, "Source");
	assertUniqueIds(diagrams, "Diagram");

	const sourceIds = new Set(sources.map((source) => source.id));
	const diagramIds = new Set(diagrams.map((diagram) => diagram.id));
	for (const source of sources) {
		assertNonEmpty(source.title, "source title", source.id);
		try {
			if (new URL(source.url).protocol !== "https:") {
				throw new Error("Source URLs must use HTTPS.");
			}
		} catch {
			throw new Error(`Source "${source.id}" must have a valid HTTPS URL.`);
		}
	}

	for (const diagram of diagrams) {
		assertNonEmpty(diagram.title, "title", diagram.id);
		assertNonEmpty(diagram.description, "description", diagram.id);
		if (
			!Number.isInteger(diagram.imageWidth) ||
			!Number.isInteger(diagram.imageHeight) ||
			diagram.imageWidth <= 0 ||
			diagram.imageHeight <= 0
		) {
			throw new Error(`Diagram "${diagram.id}" has invalid image dimensions.`);
		}
		assertNonEmpty(diagram.notePath, "note path", diagram.id);
		assertNonEmpty(diagram.textAlternative, "text alternative", diagram.id);
		assertNonEmpty(diagram.definition, "Mermaid definition", diagram.id);
		assertStringList(diagram.certifications, "certifications", diagram.id, true);
		for (const certification of diagram.certifications) {
			if (!CERTIFICATION_ID_SET.has(certification)) {
				throw new Error(
					`Diagram "${diagram.id}" references unknown certification "${certification}".`,
				);
			}
		}
		assertStringList(diagram.domains, "domains", diagram.id, true);
		assertStringList(diagram.concepts, "concepts", diagram.id, true);
		assertStringList(diagram.learningObjectives, "learning objectives", diagram.id, true);
		assertStringList(diagram.keyTakeaways, "key takeaways", diagram.id, true);
		assertStringList(diagram.commonMistakes, "common mistakes", diagram.id, false);
		assertStringList(diagram.sourceRefs, "source references", diagram.id, true);
		assertStringList(diagram.relatedDiagrams, "related diagrams", diagram.id, false);
		for (const field of ["scenario", "question", "answer", "reasoning"] as const) {
			assertNonEmpty(diagram.activeRecall[field], `active recall ${field}`, diagram.id);
		}

		if (!DIFFICULTY_SET.has(diagram.difficulty)) {
			throw new Error(`Diagram "${diagram.id}" uses an unsupported difficulty.`);
		}

		if (!DIAGRAM_TYPE_SET.has(diagram.type)) {
			throw new Error(`Diagram "${diagram.id}" uses an unsupported Mermaid type.`);
		}
		for (const sourceId of diagram.sourceRefs) {
			if (!sourceIds.has(sourceId)) {
				throw new Error(`Diagram "${diagram.id}" references missing source "${sourceId}".`);
			}
		}
		for (const relatedDiagramId of diagram.relatedDiagrams) {
			if (relatedDiagramId === diagram.id || !diagramIds.has(relatedDiagramId)) {
				throw new Error(
					`Diagram "${diagram.id}" references missing related diagram "${relatedDiagramId}".`,
				);
			}
		}
	}
}
