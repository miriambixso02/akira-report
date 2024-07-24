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
            macroArg1: `The first phase of the project involved selecting the main topic. Our group chose to recreate an iconic scene from a film. Specifically, we selected a scene from the Japanese animated film Akira (1988), commonly known as the “Akira slide.” This scene was chosen for its significant `,
            macroArg2: `<italics>cultural impact</italics>`,
            macroArg3: `, which quickly became a global phenomenon. Additionally, it featured many technical elements that interested us, such as motorcycle modeling, various particle effects (liquids, solids, and gases), and visual effects (electricity).`,

            subjTitle: `Subject`,
            subject: `In a nighttime city, two motorcyclists speed down a long, straight road at high velocity: the first, Kaneda, is a young man wearing a red coat; the other, Joker, is a large man with strange tattoos. They challenge each other, racing towards one another and nearly colliding. After passing each other, the man loses control of his motorcycle and crashes badly; Kaneda, however, manages to stop with a dramatic skid.`,

            referenceTitle: `Stylistic references`,
            reference1: `For the 3D representation of the scene, the goal was to maintain a graphical style very similar to the film’s 2D animation. To achieve this, we planned to use the anime shapes and proportions for the characters (a 1 to 6 head-to-body ratio). For the textures and renderings, we decided to follow the same anime stylistic direction, with hard, sharp shadows characterized by strong contrast.`,
            reference2: `Before starting modelling, preliminary reference research was conducted: <list><elementList>For the characters and motorcycles that were to be modelled;</elementList><elementList>For the rendering style.</elementList></list>`,

            preDid1: `Original extract from the film Akira (1988).`,
            preDid2: `Moodboards composed of references.`,

            prod1: `Production is the phase where all the necessary materials for creating the video are generated, based on the formal and stylistic foundations established during pre-production. For this project, this phase included: modelling the assets and characters for the short film; creating materials and textures to apply to the models; composing scenes by placing various elements in the camera’s view; preparing visual effects (VFX); rigging the characters; and animating the components involved.`,
            prodTitle: `Technical Notes`,
            prod2: `The models needed to reproduce the video were created from scratch because the various assets were not available online.`,
            prod3: `From the start, it was clear that Blender’s native rendering engine, Eevee, was best suited for achieving a 2D anime style without downloading additional rendering engines. However, initial tests revealed an issue with projected shadows appearing jagged, even on completely flat surfaces. To mitigate this effect, the quality parameters of the shadows were adjusted by modifying the cube size and cascade size settings in the shadow options.`,

            modellingTitle: `Modelling`,
            modelling1: `Polygon modelling was preferred over sculpting for both the motorcycles and the characters to maintain a stylized look typical of cel animation.`,
            modellingMoto: `Motorcycle Modelling`,
            modelling2: `Following the outlines from the gathered references, the basic geometric shapes that form the motorcycles were extruded. However, it was necessary to redraw the references for the front and rear of Joker’s motorcycle because the online images were not accurate enough compared to the actual bike in the original video. Next, the individual components were modelled using various modifiers, and the workload was halved using the <italics>mirror</italics> modifier. To round off the hard edges of the mesh, bevels were applied. Additionally, the size of the metal frame connected to the windshield of Kaneda’s motorcycle was adjusted using a <italics>lattice</italics> modifier. For Joker’s motorcycle, the exhaust pipes were created using Bézier curves, with their thickness managed by adjusting the bevel of the curve.`,
            modellingCharacters: `Characters Modelling`,
            modelling3: `<bold>Characters bodies:</bold> a starting mannequin was created in a T-pose following the method taught in class. Using references for top, front, and side views, a subdivided cube was modified to match the silhouette of the figure. Hands and feet were modelled separately but kept the same number of edges to connect them seamlessly to the main body using the join function (CTRL+J). From this standard mannequin, proportions were adjusted to achieve the correct character dimensions.`,
            modelling4: `<bold>Head:</bold> the head was formed by extruding points based on a reference image of the character’s head. The <italics>mirror</italics> and <italics>subdivision surface</italics> modifiers were then applied. A notable feature of the face mesh is that the area around the mouth is primarily composed of triangles. This ensures that during the material and lighting phases, unwanted shadows are avoided.`,
            modelling5: `<bold>Hair:</bold> stylized hair strands were created using curves. These strands were derived from circles, with their shape and thickness defined by a closed curve.`,
            modelling6: `<bold>Clothing:</bold> starting from a few cubes arranged according to image references from the film, a <italics>subdivision surface</italics> was applied, and the fabrics were sculpted in Sculpt Mode using a series of inflate and deform brushes. For finer details, smaller sculpting brushes were used. This process was carried out with <italics>dynamic topology</italics> enabled.`,
            modelling7: `<bold>Normal adjustment:</bold> using the Abnormal add-on (version 1.1.2), the normals are ’spherized' to achieve softer shading.`,
            modellingEnvironment: `Environment Modelling`,
            modelling8: `In the selected clip, only a few frames feature backgrounds, while the rest of the video has a black background. For the backdrop in the first and last shots, the original background image from the video was used. To achieve a parallax effect similar to the original, the image was split across two planes. This approach helped maintain greater fidelity to the reference while reducing computational load for rendering.`,
            modelling9: `To create a row of streetlights, bushes, and the guardrail, the <italics>Array</italics> Modifier was used (<italics>Fit type: fixed count; Factor X: 1.0</italics>). To avoid overloading the viewport, proxies were created using Geometry Nodes. For the bushes, a parallelepiped was subdivided and sculpted with inflate and trimmed at the ends to produce seamless bushes when repeated using the <italics>Array</italics> Modifier.`,
            modelling10: `During the modelling phase, “Mark Freestyle Edge” was used to designate which edges would interact with the Grease Pencil. To refine details that couldn't be achieved with the existing edges, strokes were drawn and interpolated to follow the movements of the models.`,

            materialTitle: `Materials`,
            material1: `To maintain an anime style with flat color fills, Color Ramps with a constant setting were generally used in the Shader Editor to manage colors and shadows. To add textures or special features (e.g., procedural patterns), the Mix Shader was utilized.`,
            material2: `<bold>Glass:</bold> the windshield and motorcycle goggles were created using the following  settings: <list><elementList>Blend Mode: Alpha Blend</elementList></list>BSDF Parameters:<list><elementList>Subsurface IOR: 1.4;</elementList> <elementList>Specular: 0.5; </elementList><elementList>Roughness: 0.31; </elementList><elementList>Transmission: 1.00; </elementList><elementList>Alpha: 0,484.</elementList>`,
            material3: `<bold>Screens:</bold> the materials for the speedometers were created by applying a video texture, which was pre-animated in After Effects. An emission shader was added to simulate the lighting effect from the LED displays. This technique was also used for the front rim of Kaneda’s motorcycle, which illuminated as it rotated in a scene.`,
            material4: `<bold>Wheel:</bold> the Brick Texture was used as a bump map, with adjusted parameters to create the vertical grooves on the wheel.`,
            material5: `<bold>Headlights:</bold> for both motorcycles, an emission material was created for the front and rear lights.`,
            material6: `<bold>Road:</bold> the material was created using a mix shader combining a video texture made in After Effects and action lines generated based on light sources.`,

            miseEnScene1: `The scenes were composed by placing the characters within the created environment and setting up all necessary lights to match the original video as closely as possible. In some shots of the original video, there are inconsistencies in the lighting placement. To stay true to the reference, the lighting was adjusted scene by scene, and in some cases, the materials of the objects were adapted.`,
            miseEnScene2: `Additionally, during scene composition, it was observed that leaving soft shadows disabled caused errors with the scene’s lighting. To address this, wide shots were rendered with soft shadows enabled, while close-up shots used hard shadows to achieve sharp-edged contours.`,

            vfx1: `<bold>Wheel Sparks:</bold> the electricity generated by Kaneda’s motorcycle wheels was created from a subdivided curve segment. A displacement modifier was applied in all directions, and a skin modifier was used for thickness. By linking the end vertices to an empty object, a random spark movement was simulated using noise applied to the empty’s movement. Additionally, the material’s position was animated over time to reuse the same mesh for sparks appearing at different moments.`,
            vfx2: `To add smaller sparks, particle systems were used with emitters provided by the previously created spark objects. Depending on the desired effect, an initial velocity was assigned to the particles in the direction of the spark’s movement.`,
            vfx3: `<bold>Dust:</bold> for Scene 15, a gas fluid simulation was created and assigned a mesh to combine the randomness of a fluid simulation with a 2D appearance using a specialized material. To gain more control over the final output, the smoke was processed sequentially with a lattice, then displacement using a custom texture, and finally texture displacement with noise. The smoke emitters were parented to the wheels and Kaneda’s foot. For Shots 13 and 14, however, smoke was created using Sculpt Mode to reduce the computational load from the gas simulation and achieve a more detailed and accurate result according to the reference.`,
            vfx4: `<bold>Pebbles:</bold> in some motorcycle shots, pebbles are scattered by the vehicles' movement. These were created using particle effects with a collection of pebbles. Larger stones were modeled as distinct meshes in various shapes.`,

            riggingMoto: `Motorcycle Rigging`,
            rigging1: `For the motorcycles, the following tutorial was used to rig them for steering functionality in Joker’s fall and Kaneda’s slide scenes.`,
            riggingCharacter: `Character Rigging`,
            rigging2: `The character rigs were created using Blender’s Rigify add-on. The <italics>metarig</italics> and weight painting were used to bind the bones to the character meshes. The weight paint of the <italics>metarig</italics> was adjusted because the auto weight feature could not ensure proper movement due to the complex mesh.`,
            rigging3: `Additional bones were created for the characters' arms and legs to animate the limbs using inverse kinematics. A crucial example is the characters' hands, which are positioned on the motorcycle handlebars. To keep the hands anchored, a <italics>Child Of</italics> constraint was added to the handlebars.`,
            riggingFace: `Shape Key Animation`,
            rigging4: `Instead of using a rig, <italics>shape keys</italics> were used for facial animation, as the characters' facial expressions are few and often static. The same was also done for other elements, for example the laces.`,

            animationTitle: `Animation`,
            animation1: `For the animation, the background was made to move rather than the characters. In the first shot, the lampposts and bushes scroll past instead of the motorcycle. Movement in all scenes is simulated using road textures and speed lines, a common technique in anime.`,
            animationCamera: `Camera Setup`,
            animation3: `<bold>Static Shots:</bold> most shots are static.`,
            animation4: `<bold>Tilt:</bold> the third shot has an upward tilt.`,
            animation5: `<bold>Follow:</bold> the fourteenth shot follows Joker's fall.`,
            animation6: `<bold>Zoom-In:</bold> the twelfth shot features a zoom-in.`,
            animationProcess: `Animation Process`,
            animation7: `<bold>Character Placement:</bold> characters were positioned in the correct poses.`,
            animation8: `<bold>Shape Keys:</bold> facial shape keys were added.`,
            animation9: `<bold>Effects:</bold> necessary effects for each scene were applied.`,
            animation10: `<bold>Rigging:</bold> character rigs were linked to the motorcycle rigs to follow the motorcycle's movement and be affected by its vibrations. A <italics>noise</italics> modifier was applied to the motorcycle rig for the vibration effect.`,
            animationHair: `Kaneda’s Hair Animation`,
            animation11: `<bold>Initial Setup:</bold> reference movements were created using <italics>wiggle bones</italics>.`,
            animation12: `<bold>Frame Generation:</bold> four frames were generated, which were repeated throughout the timeline using the <italics>cycle</italics> modifier.`,
            animationClothes: `Clothes Animation`,
            animation13: `<bold>Jacket:</bold> animated with a <italics>displacement</italics> modifier linked to an empty object. The empty moves elliptically around the jacket's x and y axes, creating a looping effect.`,
            animation14: `<bold>Gloves:</bold> animated with cloth simulation, with specific points fixed on the fingers and parts of the hand. The gloves interact with the arms and are animated with wind effects.`,
            animationComplex: `Complex scenes`,
            animation15: `In Scenes 9 and 10, which present perspectives from Joker and Kaneda, the motorcycles of the opponent appear to approach each other from a distance. Instead of using the motorcycle’s own headlight, an additional spotlight was added to project light onto the road. The spotlight’s movement was animated, and the motorcycle was linked to the spotlight's movement using a <italics>Child Of</italics> constraint. To maintain consistency with the original video, the road was slightly inclined, and a "Floor" constraint was applied to the moving motorcycle.`,
            animation16: `For Scene 14, due to the complex motion of the fall, the motorcycle's movement was initially blocked out. The rig was then refined by rotating individual bones as necessary. Joker’s body was connected to the motorcycle’s movement using a <italics>Child Of</italics> constraint, allowing adjustments to manage his separation from the motorcycle. After blocking out Joker’s movements, the keyframes were refined by removing unnecessary ones and adjusting the interpolation (<italics>quadratic easing</italics>) for those remaining.`,

            did1: `Process phases of Kaneda’s face.`,
            did2: `Initial starting strands for the hair.`,
            did3: `Kaneda’s jacket.`,
            did4: `Viewport with normal and Abnormal add-ons active.`,
            did5: `Scene with the elements affected by the <italics>Array</italics> Modifier and <italics>Proxies</italics>.`,
            did6: `Grease Pencil parameters.`,
            did7: `Kaneda’s Motorcycle Material.`,
            did8: `Kaneda’s Motorcycle Glass Material.`,
            did9: `Animated textures of the motorbikes displays, with corresponding emission maps.`,
            did10: `Wheel Material.`,
            did11: `Joker’s bike with the correct Materials.`,
            did12: `Road Material.`,
            did13: `Kaneda in T-pose.`,
            did14: `Joker in T-pose.`,
            did15: `Example of Technical Errors in the Original Shots.`,
            did16: `Sparks scene 7.`,
            did17: `Particle effect scene 15.`,
            did18: `First gas simulation for dust.`,
            did19: `Pebbles obtained with a particle effect.`,
            did20: `Joker and motorbike with the corresponding rig.`,
            did21: `Constraint applied to maintain the position of the hands on the handlebars.`,
            did22: `Lace <italics>shape key</italics> positioning diagram.`,
            did23: `Parameters for cloth simulation.`,
            did24: `Some stages of realization of the Joker’s fall.`,
            did25: `Timeline scene 14.`,

            postprod: `Post-production follows the production phase and involves organizing and modifying video parameters prepared during production. This phase also includes the addition of audio components.`,

            compositing: `Using Blender’s compositing workspace, two input nodes for layer views were set up. The lower node defined the majority of the scene, while the upper node was used to display the Grease Pencil, the motorcycle’s glass, and Kaneda’s glasses, as well as the bloom effect. This intermediate step ensured that the Grease Pencil was not obscured by the glass material in the final render.`,
            rendering1: `In the render panel, the following settings were configured to ensure the proper functioning of the color ramp and lighting effects (<italics>bloom</italics>):`,
            rendering2: `For particularly close-up scenes, such as close-ups and bust shots, the parameters were adjusted to best emulate the original scene. For example, in the front-facing motorcycle scenes, the bloom settings (<italics>radius and threshold</italics>) were reduced to meet the specific needs of each shot.`,
            rendering3: `The footage was set to 24 fps with an aspect ratio of 1.85:1 to match the original parameters. Depending on whether compositing was required or not, rendering times ranged from 20 seconds to 2 minutes.`,
            editingTitle: `Editing`,
            editing: `After rendering the individual frames as PNGs, the clips were imported and assembled in Premiere Pro according to the reference video’s sequence. The audio track was extracted from the reference and added with appropriate cuts. Minor adjustments were made for color grading and luminance to match the scene more closely, such as applying masks for darker areas and correcting specific colors using secondary HSL adjustments. The video starts with a brief animation for the title, credits, and context paragraph.`,

            didPost1: `Compositing panel for scene 15.`,
            didPost2: `Render panel parameters.`,
            didPost3: `Premiere Pro timeline for video and audio editing.`,
            didPost4: `After Effects Timeline for Intro Composition.`,

            footer1: `Computer Animation Course`,
            footer2: `Communication Design`,
            footer3: `Polytechnic University of Milan`
          }
        }
      },
      it: {
        translation: {
          description: {
            intro: `AKIRA 3D è una rielaborazione dell'omonimo anime per il corso di Computer Animation del Politecnico di Milano, ispirato dalla nostra passione per il celebre film. Il sito documenta l'intero processo, dalla concezione iniziale al rendering finale. La progettazione ha incluso la raccolta di reference, sceneggiatura, storyboard, modellazione, animazione e post-produzione.`,

            preprod: `La preproduzione è il momento precedente alla produzione dei materiali utili per l'animazione di un film. In questa fase si è scelto l'argomento del corto a partire da un prodotto multimediale già esistente, definito il soggetto delle vicende inscenate, ricercato le reference stilistiche da seguire e prodotto uno storyboard che rappresentasse le varie inquadrature.`,

            macroArgTitle: `Macro argomento`,
            macroArg1: `La prima fase del progetto rappresentava la scelta del macro-argomento: nel caso del nostro gruppo si è optato per la scena iconica di un film. La scelta in questione è stata una scena tratta dal film di animazione giapponese Akira (1988), tipicamente chiamata “Akira slide”, soprattutto per `,
            macroArg2: `<italics>l'impatto culturale</italics>`,
            macroArg3: ` che conseguì e che divenne ben presto un fenomeno diffuso in tutto il mondo. Inoltre, essa presenta molte caratteristiche tecniche che ci interessavano, quali modellazione delle moto, effetti particellari variegati (liquidi, solidi e gas) e VFX (elettricità).`,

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

            miseEnScene1: `Le scene sono state composte posizionando i personaggi nell'ambiente creato e impostando tutte le luci necessarie ad illuminare le scene in maniera più simile possibile al video originale. In alcuni shot del video originale sono presenti delle incoerenze a livello di posizionamento delle luci. Per rimanere fedeli alla reference, si è optato di modificare di scena in scena le luci che la illuminavano e in alcuni casi di adattare i materiali degli oggetti.`,
            miseEnScene2: `Inoltre, durante la composizione delle scene, si è notato che mantenendo disattivata la spunta delle soft shadow si veniva a creare un errore con le luci messe in scena. Per ovviare a ciò, si è previsto di renderizzare con le soft shadow attive le inquadrature a campo largo e con le hard shadow le inquadrature ravvicinate, ottenendo quindi contorni con ombre nette.`,

            vfx1: `<bold>Scintille ruote:</bold> l'elettricità generata dalle ruote della moto di Kaneda è stata creata a partire da un segmento di curva suddiviso, a cui è stato applicato un displacement per ogni direzione e uno skin modifier per lo spessore. Attribuendo ai vertici estremi la dipendenza da un oggetto empty, è stato possibile simulare un movimento casuale della scintilla grazie all'applicazione di un noise al movimento dell'empty stesso. Inoltre, si è andato a modificare la posizione del materiale nel tempo per poter utilizzare le stesse mesh per scintille che compaiono in momenti diversi.`,
            vfx2: `Infine, per aggiungere le scintille più piccole, sono state usate delle particelle il cui emitter era dato dagli oggetti scintilla precedentemente creati. A seconda dell'effetto che si voleva ottenere, ad esse è stata assegnata una velocità iniziale nella direzione del movimento della scintilla.`,
            vfx3: `<bold>Polvere:</bold> per la scena scena 15 è stata creata una simulazione di fluidi gassosi a cui è poi stata attribuita una mesh. Questo è stato fatto per poter avere sia la casualità di un fluido, che si può ottenere attraverso una simulazione, che l'aspetto 2d, ottenuto assegnandogli un materiale apposito. Tuttavia, per avere un maggiore controllo sull'output finale, si è applicato al fumo in sequenza prima un lattice, poi displacement con custom texture e infine un displacement della texture con noise. Gli emitter del fumo sono stati imparentati alle ruote e al piede di Kaneda. Nello shot 13 e 14, però, si è creato il fumo tramite sculpt mode, per ridurre il calcolo dato dalla simulazione del gas e per avere un risultato più dettagliato e fedele alla reference.`,
            vfx4: `<bold>Sassolini:</bold> in alcuni shot delle moto, ci sono dei sassolini che vengono sbalzati via dal passaggio dei veicoli. Questi sono stati realizzati attraverso degli effetti particellari a partire da una collection di sassolini. I sassi più grossi sono, invece, delle mesh modellate di diversa forma.`,

            riggingMoto: `Rigging moto`,
            rigging1: `Per le moto si è seguito il seguente tutorial e l'obiettivo del rig era quello di poter sterzare il manubrio per la scena di caduta di Joker e lo slittamento di Kaneda.`,
            riggingCharacter: `Rigging personaggi`,
            rigging2: `Il rig dei personaggi è stato ottenuto grazie all'add-on di Blender Rigify. Attraverso il <italics>metarig</italics> e il weight paint, i bones sono stati imparentati al corpo dei personaggi. Inoltre, è stato modificato il peso del weight paint del <italics>metarig</italics> perché, avendo una mesh molto complessa, l'auto weight non era in grado di garantire il corretto movimento delle parti.`,
            rigging3: `Per le braccia e le gambe dei personaggi, sono stati creati bones aggiuntivi per poter animare gli arti con la cinematica inversa. Un esempio importante è rappresentato dalle mani dei personaggi, le quali sono posizionate sul manubrio delle loro moto. Inoltre, per mantenerle ancorate ad esso, è stato aggiunto un constraint <italics>child of</italics> relativo al manubrio.`,
            riggingFace: `Animazioni Shape Key`,
            rigging4: `Per l'animazione della faccia, invece di applicare il rig, si è deciso di optare per l'uso di <italics>shape keys</italics>, poiché le espressioni facciali dei personaggi sono poche e spesso statiche. Lo stesso è stato fatto anche per altri elementi, per esempio i lacci.`,

            animationTitle: `Animazione`,
            animation1: `Per l'animazione della scena si è deciso di far muovere il background piuttosto che i personaggi: nella prima inquadratura sono i lampioni e i cespugli a scorrere, invece della moto. Inoltre, il senso del movimento per tutte le scene è simulato attraverso l'uso della texture della strada e delle linee di velocità, stratagemma tipicamente presente nei prodotti anime.`,
            animationCamera: `Configurazione della fotocamera`,
            animation3: `<bold>Inquadrature statiche:</bold> la maggior parte degli shot sono statici.`,
            animation4: `<bold>Tilt:</bold> il terzo shot è stato realizzato con un tilt verso l'alto`,
            animation5: `<bold>Follow:</bold> il quattordicesimo shot segue la caduta di Joker.`,
            animation6: `<bold>Zoom-In:</bold> il dodicesimo shot presenta uno zoom-in.`,
            animationProcess: `Processo di animazione`,
            animation7: `<bold>Piazzamento dei personaggi:</bold> i personaggi sono stati posizionati nelle pose corrette.`,
            animation8: `<bold>Shape Key:</bold> sono state aggiunte le espressioni facciali.`,
            animation9: `<bold>Effetti:</bold> gli effetti necessari sono stati aggiunti ad ogni scena.`,
            animation10: `<bold>Rigging:</bold> i rig dei personaggi erano collegate alle piattaforme della motocicletta per seguire il movimento della motocicletta ed essere influenzati dalle sue vibrazioni. Un modificatore <italics>noise</italics> è stato applicato alla motocicletta per dare l'effetto vibrazione.`,
            animationHair: `Animazione capelli di Kaneda`,
            animation11: `<bold>Setup iniziale:</bold> i movimenti di riferimento sono stati creati utilizzando <italics>wiggle bones</italics>.`,
            animation12: `<bold>Generazione dei frame:</bold> sono stati generati quattro fotogrammi, che sono stati ripetuti su tutta la sequenza temporale utilizzando il modificatore <italics>cycle</italics>.`,
            animationClothes: `Animazione vestiti`,
            animation13: `<bold>Giacca:</bold> il movimento si è ottenuto grazie all'uso di un modificatore <italics>displacement</italics> dipendente da un oggetto empty. Quest'ultimo, attraverso il constraint follow path, si muove con un moto ellittico attorno agli assi x e y della giacca, formando un loop.`,
            animation14: `<bold>Guanti:</bold> animati con la simulazione del cloth con pinpoint sulle dita e le parti della mano che dovevano rimanere fisse. Essi collidono con le braccia e sono animati grazie all'aggiunta del vento.`,
            animationComplex: `Scene complesse`,
            animation15: `Le scene 9 e 10 presentavano una soggettiva prima dal punto di vista di Joker e poi dal punto di vista di Kaneda. In esse, si potevano vedere le moto dell'avversario che in lontananza si avvicinavano sempre di più. La luce del fanale delle moto, però, non si è ottenuta dalla moto stessa, ma è stato necessario aggiungere una luce spotlight di supporto che si proiettava sulla strada. In seguito, è stato animato il movimento di questa luce e, attraverso il constraint <italics>child of</italics>, la moto è stata collegata al movimento della spotlight. Inoltre, per mantenere la coerenza delle posizioni del video originale, la strada è stata leggermente inclinata e applicato il constraint floor alla moto in movimento.`,
            animation16: `Per la scena 14, dato il movimento complesso della caduta, si è prima realizzato il blocking della moto. Successivamente, si è affinato il movimento ruotando i singoli bone del rig della moto quando necessario. Attraverso il constraint <italics>child of</italics>, il corpo di Joker è stato collegato al movimento della moto, permettendo di regolarne l'influenza per gestire lo stacco dalla moto. Successivamente, si è proceduto con il blocking di Joker e il successivo raffinamento dei movimenti. Per ottenere un risultato ottimale, sono stati creati molti keyframe, i quali sono stati poi puliti rimuovendo quelli non necessari e modificando l'interpolazione (<italics>quadratic easing</italics>) di quelli rimasti.`,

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
            did15: `Esempio di errori tecnici presenti negli shot originali.`,
            did16: `Scintille scena 7.`,
            did17: `Effetto particellare scena 15.`,
            did18: `Prima simulazione di gas per la polvere.`,
            did19: `Sassolini ottenuti con effetto particellare.`,
            did20: `Joker e moto con il corrispettivo rig.`,
            did21: `Constraint applicato per mantenere la posizione delle mani sul manubrio.`,
            did22: `Schema di posizionamento delle <italics>shape key</italics> dei lacci.`,
            did23: `Parametri per la simulazione del cloth.`,
            did24: `Alcune fasi di realizzazione della caduta di Joker.`,
            did25: `Timeline scena 14.`,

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
            didPost4: `Timeline di After Effects per la composrizione dell'intro.`,

            footer1: `Corso di Computer Animation`,
            footer2: `Design della Comunicazione`,
            footer3: `Politecnico di Milano`
          }
        }
      }
    }

  });

export default i18n;