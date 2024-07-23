import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  // detect user language
  // learn more: https://github.com/i18next/i18next-browser-languageDetector
  .use(LanguageDetector)
  // pass the i18n instance to react-i18next.
  .use(initReactI18next)
  // init i18next
  // for all options read: https://www.i18next.com/overview/configuration-options
  .init({
    debug: true,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false, // not needed for react as it escapes by default
    },
    resources: {
      en: {
        translation: {
          description: {
            intro: `AKIRA 3D is a reimagining of the eponymous anime for the Computer Animation course at the Polytechnic University of Milan, inspired by our passion for the renowned film. The site documents the entire process, from the initial concept to the final rendering. The design included gathering references, scripting, storyboarding, modelling, animation, and post-production.`,

            preprod: `Pre-production is the phase that precedes the creation of materials necessary for animating a film. During this stage, the topic of the short film was chosen based on an existing multimedia product. The storyline was defined, stylistic references to follow were researched, and a storyboard representing the different shots was created.`,

            macroArgTitle: `Macro topic`,
            macroArg: `The first phase of the project involved selecting the main topic. Our group chose to recreate an iconic scene from a film. Specifically, we selected a scene from the Japanese animated film Akira (1988), commonly known as the “Akira slide.” This scene was chosen for its significant <italics><link>cultural impact</link></italics>, which quickly became a global phenomenon. Additionally, it featured many technical elements that interested us, such as motorcycle modeling, various particle effects (liquids, solids, and gases), and visual effects (electricity).`,

            subjTitle: `Subject`,
            subject: `In a nighttime city, two motorcyclists speed down a long, straight road at high velocity: the first, Kaneda, is a young man wearing a red coat; the other, Joker, is a large man with strange tattoos. They challenge each other, racing towards one another and nearly colliding. After passing each other, the man loses control of his motorcycle and crashes badly; Kaneda, however, manages to stop with a dramatic skid.`,

            referenceTitle: `Stylistic references`,
            reference1: `For the 3D representation of the scene, the goal was to maintain a graphical style very similar to the film's 2D animation. To achieve this, we planned to use the anime shapes and proportions for the characters (a 1 to 6 head-to-body ratio). For the textures and renderings, we decided to follow the same anime stylistic direction, with hard, sharp shadows characterized by strong contrast.`,
            reference2: `Before starting modelling, preliminary reference research was conducted: <list><elementList>For the characters and motorcycles that were to be modelled;</elementList><elementList>For the rendering style.</elementList></list>`,

            preDid1: `Original extract from the film Akira (1988).`,
            preDid2: `Moodboards composed of references.`,

            prod1: `Production is the phase where all the necessary materials for creating the video are generated, based on the formal and stylistic foundations established during pre-production. For this project, this phase included: modelling the assets and characters for the short film; creating materials and textures to apply to the models; composing scenes by placing various elements in the camera's view; preparing visual effects (VFX); rigging the characters; and animating the components involved.`,
            prodTitle: `Technical Notes`,
            prod2: `The models needed to reproduce the video were created from scratch because the various assets were not available online.`,
            prod3: `From the start, it was clear that Blender's native rendering engine, Eevee, was best suited for achieving a 2D anime style without downloading additional rendering engines. However, initial tests revealed an issue with projected shadows appearing jagged, even on completely flat surfaces. To mitigate this effect, the quality parameters of the shadows were adjusted by modifying the cube size and cascade size settings in the shadow options.`,

            modellingTitle: `Modelling`,
            modelling1: `Polygon modelling was preferred over sculpting for both the motorcycles and the characters to maintain a stylized look typical of cel animation.`,
            modellingMoto: `Motorcycle Modelling`,
            modelling2: `Following the outlines from the gathered references, the basic geometric shapes that form the motorcycles were extruded. However, it was necessary to redraw the references for the front and rear of Joker's motorcycle because the online images were not accurate enough compared to the actual bike in the original video. Next, the individual components were modelled using various modifiers, and the workload was halved using the <italics>mirror</italics> modifier. To round off the hard edges of the mesh, bevels were applied. Additionally, the size of the metal frame connected to the windshield of Kaneda's motorcycle was adjusted using a <italics>lattice</italics> modifier. For Joker's motorcycle, the exhaust pipes were created using Bézier curves, with their thickness managed by adjusting the bevel of the curve.`,
            modellingCharacters: `Characters Modelling`,
            modelling3: `<bold>Characters bodies:</bold> a starting mannequin was created in a T-pose following the method taught in class. Using references for top, front, and side views, a subdivided cube was modified to match the silhouette of the figure. Hands and feet were modelled separately but kept the same number of edges to connect them seamlessly to the main body using the join function (CTRL+J). From this standard mannequin, proportions were adjusted to achieve the correct character dimensions.`,
            modelling4: `<bold>Head:</bold> the head was formed by extruding points based on a reference image of the character's head. The <italics>mirror</italics> and <italics>subdivision surface</italics> modifiers were then applied. A notable feature of the face mesh is that the area around the mouth is primarily composed of triangles. This ensures that during the material and lighting phases, unwanted shadows are avoided.`,
            modelling5: `<bold>Hair:</bold> stylized hair strands were created using curves. These strands were derived from circles, with their shape and thickness defined by a closed curve.`,
            modelling6: `<bold>Clothing:</bold> starting from a few cubes arranged according to image references from the film, a <italics>subdivision surface</italics> was applied, and the fabrics were sculpted in Sculpt Mode using a series of inflate and deform brushes. For finer details, smaller sculpting brushes were used. This process was carried out with <italics>dynamic topology</italics> enabled.`,
            modelling7: `<bold>Normal adjustment:</bold> using the Abnormal add-on (version 1.1.2), the normals are 'spherized' to achieve softer shading.`,
            modellingEnvironment: `Environment Modelling`,
            modelling8: `In the selected clip, only a few frames feature backgrounds, while the rest of the video has a black background. For the backdrop in the first and last shots, the original background image from the video was used. To achieve a parallax effect similar to the original, the image was split across two planes. This approach helped maintain greater fidelity to the reference while reducing computational load for rendering.`,
            modelling9: `To create a row of streetlights, bushes, and the guardrail, the <italics>Array</italics> Modifier was used (<italics>Fit type: fixed count; Factor X: 1.0</italics>). To avoid overloading the viewport, proxies were created using Geometry Nodes. For the bushes, a parallelepiped was subdivided and sculpted with inflate and trimmed at the ends to produce seamless bushes when repeated using the <italics>Array</italics> Modifier.`,
            modelling10: `During the modelling phase, “Mark Freestyle Edge” was used to designate which edges would interact with the Grease Pencil. To refine details that couldn't be achieved with the existing edges, strokes were drawn and interpolated to follow the movements of the models.`,

            materialTitle: `Materials`,
            material1: `To maintain an anime style with flat color fills, Color Ramps with a constant setting were generally used in the Shader Editor to manage colors and shadows. To add textures or special features (e.g., procedural patterns), the Mix Shader was utilized.`,
            material2: `<bold>Glass:</bold> the windshield and motorcycle goggles were created using the following  settings: <list><elementList>Blend Mode: Alpha Blend</elementList></list>BSDF Parameters:<list><elementList>Subsurface IOR: 1.4;</elementList> <elementList>Specular: 0.5; </elementList><elementList>Roughness: 0.31; </elementList><elementList>Transmission: 1.00; </elementList><elementList>Alpha: 0,484.</elementList>`,
            material3: `<bold>Screens:</bold> the materials for the speedometers were created by applying a video texture, which was pre-animated in After Effects. An emission shader was added to simulate the lighting effect from the LED displays. This technique was also used for the front rim of Kaneda's motorcycle, which illuminated as it rotated in a scene.`,
            material4: `<bold>Wheel:</bold> the Brick Texture was used as a bump map, with adjusted parameters to create the vertical grooves on the wheel.`,
            material5: `<bold>Headlights:</bold> for both motorcycles, an emission material was created for the front and rear lights.`,
            material6: `<bold>Road:</bold> the material was created using a mix shader combining a video texture made in After Effects and action lines generated based on light sources.`,


            did1: `Process phases of Kaneda's face.`,
            did2: `Initial starting strands for the hair.`,
            did3: `Kaneda's jacket.`,
            did4: `Viewport with normal and Abnormal add-ons active.`,
            did5: `Scene with the elements affected by the <italics>Array</italics> Modifier and <italics>Proxies</italics>.`,
            did6: `Grease Pencil parameters.`,
            did7: `Kaneda's Motorcycle Material.`,
            did8: `Kaneda's Motorcycle Glass Material.`,
            did9: `Animated textures of the motorbikes displays, with corresponding emission maps.`,
            did10: `Wheel Material.`,
            did11: `Joker's bike with the correct Materials.`,
            did12: `Road Material.`,
            did13: `Kaneda in T-pose.`,
            did14: `Joker in T-pose.`,





            postprod: `Post-production follows the production phase and involves organizing and modifying video parameters prepared during production. This phase also includes the addition of audio components.`,

            compositing: `Using Blender's compositing workspace, two input nodes for layer views were set up. The lower node defined the majority of the scene, while the upper node was used to display the Grease Pencil, the motorcycle's glass, and Kaneda's glasses, as well as the bloom effect. This intermediate step ensured that the Grease Pencil was not obscured by the glass material in the final render.`,
            rendering1: `In the render panel, the following settings were configured to ensure the proper functioning of the color ramp and lighting effects (<italics>bloom</italics>):`,
            rendering2: `For particularly close-up scenes, such as close-ups and bust shots, the parameters were adjusted to best emulate the original scene. For example, in the front-facing motorcycle scenes, the bloom settings (<italics>radius and threshold</italics>) were reduced to meet the specific needs of each shot.`,
            rendering3: `The footage was set to 24 fps with an aspect ratio of 1.85:1 to match the original parameters. Depending on whether compositing was required or not, rendering times ranged from 20 seconds to 2 minutes.`,
            editingTitle: `Editing`,
            editing: `After rendering the individual frames as PNGs, the clips were imported and assembled in Premiere Pro according to the reference video's sequence. The audio track was extracted from the reference and added with appropriate cuts. Minor adjustments were made for color grading and luminance to match the scene more closely, such as applying masks for darker areas and correcting specific colors using secondary HSL adjustments. The video starts with a brief animation for the title, credits, and context paragraph.`,

            didPost1: `Compositing panel for scene 15.`,
            didPost2: `Render panel parameters.`,
            didPost3: `Premiere Pro timeline for video and audio editing.`,
            didPost4: `After Effects Timeline for Intro Composition.`
          }
        }
      },
      it: {
        translation: {
          description: {
            intro: `AKIRA 3D è una rielaborazione dell'omonimo anime per il corso di Computer Animation del Politecnico di Milano, ispirato dalla nostra passione per il celebre film. Il sito documenta l'intero processo, dalla concezione iniziale al rendering finale. La progettazione ha incluso la raccolta di reference, sceneggiatura, storyboard, modellazione, animazione e post-produzione.`,

            preprod: `La preproduzione è il momento precedente alla produzione dei materiali utili per l'animazione di un film. In questa fase si è scelto l'argomento del corto a partire da un prodotto multimediale già esistente, definito il soggetto delle vicende inscenate, ricercato le reference stilistiche da seguire e prodotto uno storyboard che rappresentasse le varie inquadrature.`,

            macroArgTitle: `Macro argomento`,
            macroArg: `La prima fase del progetto rappresentava la scelta del macro-argomento: nel caso del nostro gruppo si è optato per la scena iconica di un film. La scelta in questione è stata una scena tratta dal film di animazione giapponese Akira (1988), tipicamente chiamata “Akira slide”, soprattutto per <italics><link>l'impatto culturale</link></italics> che conseguì e che divenne ben presto un fenomeno diffuso in tutto il mondo. Inoltre, essa presenta molte caratteristiche tecniche che ci interessavano, quali modellazione delle moto, effetti particellari variegati (liquidi, solidi e gas) e VFX (elettricità).`,

            subjTitle: `Soggetto`,
            subject: `In una città notturna, su un lungo rettilineo, sfrecciano ad una forte velocità due motociclisti: il primo, Kaneda, è un ragazzo con un cappotto rosso, l'altro, Joker, è un grosso uomo con degli strani tatuaggi. I due si sfidano, iniziando a sfrecciare uno verso l'altro, quasi collidendo tra di loro. Dopo essersi superati a vicenda, l'uomo perde il controllo della moto, cadendo rovinosamente; Kaneda invece, con una grande derapata, riesce a frenare.`,

            referenceTitle: `Reference stilistiche`,
            reference1: `Per la rappresentazione 3d della scena si voleva mantenere uno stile grafico molto simile all'animazione 2d del film. Per ottenere ciò, è stato previsto di utilizzare le forme e proporzioni anime dei personaggi (1 a 6 testa-corpo ratio). Nel caso delle texture e dei rendering si è quindi preferito seguire la direzione stilistica sempre anime con ombre dure e nette, caratterizzate da un forte contrasto.`,
            reference2: `Prima di iniziare la modellazione è stata eseguita una ricerca preliminare di reference: <list><elementList>Per i personaggi e le motociclette che sono state modellate;</elementList><elementList>Per lo stile di rendering.</elementList></list>`,

            preDid1: `Estratto originale dal film Akira (1988).`,
            preDid2: `Moodboard composte di reference.`,

            prod1: `La production è quel momento in cui, a partire dai presupposti formali e stilistici stabiliti durante la preproduzione, si generano tutti i materiali necessari per la produzione del video stesso. Per il progetto, questa fase ha compreso: modellazione degli asset e dei personaggi del corto; produzione dei materiali e delle texture da attribuire ai modelli; composizione delle scene inserendo i vari elementi nel campo della camera; preparazione degli effetti visivi (VFX); rigging dei personaggi; animazione vera e propria delle componenti in gioco.`,
            prodTitle: `Note Tecniche`,
            prod2: `I modelli necessari per riprodurre il video sono stati modellati a partire da zero, in quanto non è stato possibile trovare i diversi asset online.`,
            prod3: `Fin da subito, si è capito che l'engine di rendering nativo di Blender (evitando di scaricare altri eventuali motori di rendering) più adatto per restituire uno stile anime 2d è Eevee. Però, in alcune prove iniziali, è stato riscontrato un problema causato dalle ombre proiettate: esse risultavano seghettate, nonostante le superfici potessero essere completamente piatte. Per ridurre questo effetto sono stati alterati i parametri qualitativi delle ombre, modificando nelle shadows il cube size e il cascade size.`,

            modellingTitle: `Modellazione`,
            modelling1: `È stata privilegiata la modellazione a poligoni rispetto allo sculpting, sia per le moto che per i personaggi, per mantenere un look stilizzato tipico dell'animazione a celle.`,
            modellingMoto: `Modellazione moto`,
            modelling2: `Seguendo l'outline delle reference raccolte, sono state estruse le forme geometriche di base che compongono le moto. Però, è stato necessario ridisegnare le reference per il fronte e il retro della moto di Joker perché le immagini online non erano abbastanza fedeli all'effettiva moto presente nel video originale. Successivamente, si è passati alla modellazione dei singoli componenti attraverso anche l'uso di diversi modifiers e il lavoro è stato dimezzato usando il modificatore <italics>mirror</italics>. Per stondare gli spigoli duri della mesh, sono stati eseguiti dei bevel. Inoltre, sono state aggiustate le dimensioni della scocca di metallo collegata al parabrezza della moto di Kaneda con un modificatore <italics>lattice</italics>. Per la moto di Joker, i tubi di scappamento sono stati realizzati attraverso le curve di Béziers, il cui spessore è stato gestito modificando il bevel della curva.`,
            modellingCharacters: `Modellazione personaggi`,
            modelling3: `<bold>Corpi dei personaggi:</bold> è stato creato un manichino di partenza in t-pose seguendo il metodo proposto in classe, in cui, usando delle reference per la visione dall'alto, di fronte e laterale, si andava a modificare un cubo suddiviso in tante facce per ricostruire la forma seguendo il perimetro della figura. Le mani e i piedi sono stati realizzati in un file separato, mantenendo, però, lo stesso numero di edges per collegarli al corpo principale e unirli con join (CTRL+J). A partire dal manichino standard sono state modificate le proporzioni per ottenere le dimensioni corrette dei personaggi.`,
            modelling4: `<bold>Testa:</bold> si è ottenuta estruendo i punti a partire da una reference della testa del personaggio. In seguito, sono stati applicati i modificatori <italics>mirror</italics> e <italics>subdivision surface</italics>. Una particolarità della faccia è il fatto che la mesh attorno alla bocca è composta principalmente da triangoli, in maniera tale che in fase di inserimento dei materiali e delle luci, non si venissero a formare delle ombre non volute.`,
            modelling5: `<bold>Capelli:</bold> utilizzando le curve, si è andato a creare delle ciocche di capelli stilizzati, ricavate a partire dal cerchio, la cui forma e spessore erano dettate da una curva chiusa.`,
            modelling6: ` <bold>Vestiti:</bold> a partire da alcuni cubi disposti secondo le reference delle immagini del film, si è applicato un <italics>subdivision surface</italics> e si è andato a scolpire i tessuti, nella sculpt mode, usando una serie di inflate e deform. Per i dettagli minori sono stati usati pennelli di incisione più; piccoli. Il tutto è stato fatto utilizzando il <italics>dynamic topology</italics>.`,
            modelling7: `<bold>Regolazione delle normali:</bold> usando l'add-on Abnormal (versione 1.1.2) si “sferizzano” le normali per ottenere uno shading più soft.`,
            modellingEnvironment: `Modellazione ambiente`,
            modelling8: `Nella clip selezionata, solo alcuni frame presentano degli sfondi, mentre nel resto del video il background è nero. Per il fondale nella prima e ultima inquadratura è stata utilizzata l'immagine originale dello sfondo del video e, per ottenere un effetto di parallasse simile a quello originale, essa è stata divisa su due piani. Questa scelta ha permesso di mantenere una maggiore fedeltà con la reference e ridurre il peso di calcolo per il rendering.`,
            modelling9: `Per ottenere una fila di lampioni, i cespugli e il guardrail si è utilizzato il modificatore <italics>array</italics> (<italics>Fit type: fixed count; Factor X: 1.0</italics>). Per non appesantire la scena nella viewport sono state create delle <italics>proxies</italics> attraverso i geometry nodes. Infine, per quanto riguarda i cespugli, essi sono stati realizzati a partire da un parallelepipedo a cui è stato applicato un <italics>subdivide</italics> ed è stato scolpito con inflate e tagliato alle estremità, al fine di ottenere dei cespugli seamless nel momento in cui venivano ripetuti per mezzo del modificatore array.`,
            modelling10: `Nella fase di modellazione attraverso “mark freestyle edge” sono stati segnati quali spigoli avrebbero interagito con la grease pencil. Per andare a rifinire i dettagli che non erano realizzabili attraverso gli edges già esistenti, sono stati disegnati i tratti e interpolati per seguire i movimenti dei modelli.`,

            materialTitle: `Materiali`,
            material1: `Al fine di mantenere uno stile anime con campiture piatte, sono state usate, in generale, nello shader editor delle color ramp con impostazione constant che gestivano i colori e le ombre. Per aggiungervi delle texture o caratteristiche particolari (es. pattern procedurali) è stato usato il mix shader.`,
            material2: `<bold>Vetro:</bold> parabrezza e occhiali da motocicletta sono stati realizzati usando i seguenti parametri: <list><elementList>Blend Mode: Alpha Blend</elementList></list>BSDF Parameters:<list><elementList>Subsurface IOR: 1.4;</elementList> <elementList>Specular: 0.5; </elementList><elementList>Roughness: 0.31; </elementList><elementList>Transmission: 1.00; </elementList><elementList>Alpha: 0,484.</elementList>`,
            material3: `<bold>Schermi:</bold> i materiali dei contachilometri sono stati ottenuti andando ad applicarvi un video texture, precedentemente animato in After Effects. Inoltre, è stato aggiunto un emission per creare l'effetto di illuminazione dato dai led delle scritte. Questo metodo, oltre ad essere stato utilizzato per il display delle moto, è stato usato anche per il cerchione anteriore della moto di Kaneda, che in una scena si illuminava ruotando su sé stesso.`,
            material4: `<bold>Ruota:</bold> utilizzando la brick texture come bump e modificandone i parametri si è ottenuto un materiale che presentava le linee verticali delle scanalature della ruota..`,
            material5: `<bold>Fanali:</bold> per entrambe le moto si è creato un materiale con emission per i fari anteriori e posteriori.`,
            material6: `<bold>Strada:</bold> il materiale utilizzato è stato ottenuto attraverso il mix shader di un video texture realizzato su After Effects e di linee di azione che si generano in base alle sorgenti di luce.`,

            did1: `Fasi di lavorazione della faccia di Kaneda.`,
            did2: `Ciocche iniziali di partenza per i capelli.`,
            did3: `Giacca di Kaneda.`,
            did4: `Viewport con normali e Abnormal add-on attivi.`,
            did5: `Scena con gli elementi influenzati dal modificatore <italics>array</italics> e le <italics>proxies</italics>.`,
            did6: `Parametri della Grease Pencil.`,
            did7: `Materiale della moto di Kaneda.`,
            did8: `Materiale del vetro della moto di Kaneda.`,
            did9: `Texture animate dei display delle moto, con corrispettive mappe emission.`,
            did10: `Materiale della ruota.`,
            did11: `Moto di Joker con i materiali corretti.`,
            did12: `Materiale della strada.`,
            did13: `Kaneda in T-pose.`,
            did14: `Joker in T-pose.`,





            postprod: `La postproduzione è il momento successivo alla production e consiste nell'organizzazione e modifica di alcuni parametri dei video preparati durante la produzione. In questa fase viene aggiunta anche la componente audio.`,

            compositing: `Usando l'area di lavoro di Blender per il compositing, si è fatto il set up di due nodi input per i layerview. Quello inferiore definiva la quasi totalità della scena; quello superiore era adibito alla visualizzazione della grease pencil, del vetro della moto e degli occhiali di Kaneda, oltre che del bloom. Questo passaggio intermedio è servito per evitare che la grease pencil venisse nascosta dal materiale del vetro nel render finale.`,

            rendering1: `Nel pannello di render sono state impostate le seguenti caratteristiche per assicurare il corretto funzionamento della color ramp e delle luci (<italics>bloom</italics>):`,
            rendering2: `Inoltre, per le scene particolarmente ravvicinate, come i primi piani e i mezzi busti, sono stati modificati i parametri per emulare al meglio la scena originale. Un esempio è dato dalle scene delle motociclette frontali, in cui il bloom è stato ridotto (<italics>radius e threshold</italics>) per rispondere alle esigenze dei singoli shot.`,
            rendering3: `Il metraggio è a 24 fps e con aspect ratio 1.85:1 che riprende i parametri originali. I render, a seconda se dovevano fare compositing o meno, richiedevano tra i 20 secondi e i 2 minuti.`,

            editingTitle: `Montaggio`,
            editing: `Dopo il rendering dei singoli frame come png, le clip sono state importate e unite in un progetto Premiere Pro, nel quale sono state montate nel corretto ordine dettato dal video reference. Da quest'ultimo è stata estrapolata la traccia audio, che abbiamo inserito con gli appositi tagli. Inoltre sono state conferite alcune piccole modifiche lumetriche e di color grading alle clip, per rendere la scena ancora più fedele, come ad esempio delle maschere per rendere alcune zone più scure, o correzioni, tramite l'HSL secondario, di alcuni colori specifici. All'inizio del video è stata inserita una piccola animazione per il titolo, i crediti e un breve paragrafo che è utile a dare contesto alla scena.`,

            didPost1: `Pannello di compositing per la scena 15.`,
            didPost2: `Parametri del pannello di rendering.`,
            didPost3: `Timeline di Premiere Pro per il montaggio video e audio.`,
            didPost4: `Timeline di After Effects per la composrizione dell'intro.`
          }
        }
      }
    }

  });

export default i18n;