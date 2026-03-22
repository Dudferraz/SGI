
// JavaScript desenvolvido por Duarte Ferraz 2221447 e Ricardo Oliveira 2221477
// No âmbito do projeto de SGI 1ºS Época Periódica 23/24

import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import * as THREE from 'three'

//-------------Variáveis Globais-----------------------------------------------------------------------

let cena = new THREE.Scene()
const textureLoader = new THREE.TextureLoader()
cena.background = new THREE.Color(0xDDDDDD)        // Cor de fundo - cinzento

console.log(cena)

// Inicialização de variáveis AnimationMixer para cada animação
let misturador_Portatil = new THREE.AnimationMixer(cena)
let misturador_Gaveta_L = new THREE.AnimationMixer(cena)
let misturador_Gaveta_R = new THREE.AnimationMixer(cena)
let misturador_Porta_L = new THREE.AnimationMixer(cena)
let misturador_Porta_R = new THREE.AnimationMixer(cena)
// Livro_0 a Livro_9 representam as 10 páginas do livro sobre a secretária
let misturador_Livro_0 = new THREE.AnimationMixer(cena)
let misturador_Livro_1 = new THREE.AnimationMixer(cena)
let misturador_Livro_2 = new THREE.AnimationMixer(cena)
let misturador_Livro_3 = new THREE.AnimationMixer(cena)
let misturador_Livro_4 = new THREE.AnimationMixer(cena)
let misturador_Livro_5 = new THREE.AnimationMixer(cena)
let misturador_Livro_6 = new THREE.AnimationMixer(cena)
let misturador_Livro_7 = new THREE.AnimationMixer(cena)
let misturador_Livro_8 = new THREE.AnimationMixer(cena)
let misturador_Livro_9 = new THREE.AnimationMixer(cena)

// Variáveis de textura originais do vime e madeira
let vime_Original = new THREE.MeshStandardMaterial()
let madeira_Original = new THREE.MeshPhysicalMaterial()

// Definição das variáveis de tamanho do canvas em proporção da tela original
let width = window.innerWidth * 0.60
let height = window.innerHeight * 0.9

// inicialização das ações referentes às animações 
let acao_Portatil = null
let acao_Gaveta_L = null
let acao_Gaveta_R = null
let acao_Porta_L = null
let acao_Porta_R = null
let acao_Livro_0 = null
let acao_Livro_1 = null
let acao_Livro_2 = null
let acao_Livro_3 = null
let acao_Livro_4 = null
let acao_Livro_5 = null
let acao_Livro_6 = null
let acao_Livro_7 = null
let acao_Livro_8 = null
let acao_Livro_9 = null

// Inicialização de vetores
let decoracao = []  // Vetor para toda a decoração extra secretária (excepto fundo e chão)
let madeira = []    // Vetor com todas as "Meshes" de madeira do modelo da secretária original
let vime = []
let medidas = []    // Vetor das medidas da secretária
let elementos = []  // Vetor dos elementos físicos mais significativos para não sobrecarregar o raytracer


let raycaster = new THREE.Raycaster()
let rato = new THREE.Vector2()


let delta = 0   // Tempo desde a última atualização

// Tempo global
let relogio = new THREE.Clock()   // Componente que obtém o delta

// Tempos referentes a cada animação
let relogio_Portatil = new THREE.Clock()
let relogio_Gaveta_L = new THREE.Clock()
let relogio_Gaveta_R = new THREE.Clock()
let relogio_Porta_L = new THREE.Clock()
let relogio_Porta_R = new THREE.Clock()
let relogio_Livro_0 = new THREE.Clock()
let relogio_Livro_1 = new THREE.Clock()
let relogio_Livro_2 = new THREE.Clock()
let relogio_Livro_3 = new THREE.Clock()
let relogio_Livro_4 = new THREE.Clock()
let relogio_Livro_5 = new THREE.Clock()
let relogio_Livro_6 = new THREE.Clock()
let relogio_Livro_7 = new THREE.Clock()
let relogio_Livro_8 = new THREE.Clock()
let relogio_Livro_9 = new THREE.Clock()

let latencia_minima = 1 / 60    // Tempo mínimo entre cada atualização


let camara = new THREE.PerspectiveCamera(50, width / height, 0.01, 1000)
camara.position.set(-1, 0.7, 1.8)


let meuCanvas = document.getElementById("meuCanvas")
let renderer = new THREE.WebGLRenderer({ canvas: meuCanvas })
renderer.setSize(width, height)
renderer.shadowMap.type = THREE.PCFSoftShadowMap // Tratamento da qualidade das sombras
renderer.shadowMap.enabled = true

let controls = new OrbitControls(camara, renderer.domElement)

// Definições inibitórias de controlo de Órbita 
controls.enablePan = false
controls.maxDistance = 2.9
controls.minDistance = 1
controls.maxPolarAngle = 1.60


// Inicialização dos vários botões necessários e "triggering" da função correspondente
let btn_hide = document.getElementById('btn_hide')
let btn_fundo = document.getElementById('btn_fundo')
let btn_medidas = document.getElementById('btn_medidas')
let btn_nogueira = document.getElementById('btn_nogueira')
let btn_cerejeira = document.getElementById('btn_cerejeira')
let btn_mogno = document.getElementById('btn_mogno')
let btn_vime1 = document.getElementById('btn_vime1')
let btn_vime2 = document.getElementById('btn_vime2')
let btn_vime3 = document.getElementById('btn_vime3')

btn_hide.addEventListener("click", hide)
btn_nogueira.addEventListener("click", nogueiraF)
btn_cerejeira.addEventListener("click", cerejeiraF)
btn_mogno.addEventListener("click", mognoF)
btn_vime1.addEventListener("click", vime1F)
btn_vime2.addEventListener("click", vime2F)
btn_vime3.addEventListener("click", vime3F)
btn_medidas.addEventListener("click", medidasF)
btn_fundo.addEventListener("click", fundoF)

//-------------Carregador-----------------------------------------------------------------------

let carregador = new GLTFLoader()
carregador.load(
    'model+texturas/DuarteFerraz-RicardoOliveira.gltf',
    function (gltf) {
        cena.add(gltf.scene)

        // Associação de cada ação à sua animação correspondente
        let clipe_Portatil = THREE.AnimationClip.findByName(gltf.animations, 'Armature')
        acao_Portatil = misturador_Portatil.clipAction(clipe_Portatil)
        let clipe_Gaveta_L = THREE.AnimationClip.findByName(gltf.animations, 'Gaveta_LAction')
        acao_Gaveta_L = misturador_Gaveta_L.clipAction(clipe_Gaveta_L)
        let clipe_Gaveta_R = THREE.AnimationClip.findByName(gltf.animations, 'Gaveta_RAction')
        acao_Gaveta_R = misturador_Gaveta_R.clipAction(clipe_Gaveta_R)
        let clipe_Porta_L = THREE.AnimationClip.findByName(gltf.animations, 'Porta_LAction')
        acao_Porta_L = misturador_Porta_L.clipAction(clipe_Porta_L)
        let clipe_Porta_R = THREE.AnimationClip.findByName(gltf.animations, 'Porta_RAction')
        acao_Porta_R = misturador_Porta_R.clipAction(clipe_Porta_R)
        let clipe_Livro_0 = THREE.AnimationClip.findByName(gltf.animations, 'Key.009Action')
        acao_Livro_0 = misturador_Livro_0.clipAction(clipe_Livro_0)
        let clipe_Livro_1 = THREE.AnimationClip.findByName(gltf.animations, 'Key.008Action')
        acao_Livro_1 = misturador_Livro_1.clipAction(clipe_Livro_1)
        let clipe_Livro_2 = THREE.AnimationClip.findByName(gltf.animations, 'Key.007Action')
        acao_Livro_2 = misturador_Livro_2.clipAction(clipe_Livro_2)
        let clipe_Livro_3 = THREE.AnimationClip.findByName(gltf.animations, 'Key.006Action')
        acao_Livro_3 = misturador_Livro_3.clipAction(clipe_Livro_3)
        let clipe_Livro_4 = THREE.AnimationClip.findByName(gltf.animations, 'Key.005Action')
        acao_Livro_4 = misturador_Livro_4.clipAction(clipe_Livro_4)
        let clipe_Livro_5 = THREE.AnimationClip.findByName(gltf.animations, 'Key.004Action')
        acao_Livro_5 = misturador_Livro_5.clipAction(clipe_Livro_5)
        let clipe_Livro_6 = THREE.AnimationClip.findByName(gltf.animations, 'Key.003Action')
        acao_Livro_6 = misturador_Livro_6.clipAction(clipe_Livro_6)
        let clipe_Livro_7 = THREE.AnimationClip.findByName(gltf.animations, 'Key.002Action')
        acao_Livro_7 = misturador_Livro_7.clipAction(clipe_Livro_7)
        let clipe_Livro_8 = THREE.AnimationClip.findByName(gltf.animations, 'Key.001Action')
        acao_Livro_8 = misturador_Livro_8.clipAction(clipe_Livro_8)
        let clipe_Livro_9 = THREE.AnimationClip.findByName(gltf.animations, 'KeyAction')
        acao_Livro_9 = misturador_Livro_9.clipAction(clipe_Livro_9)

        // Inversão do TimeScale uma vez que o TimeScale inicial é o oposto do pretendido
        misturador_Portatil.timeScale = -1
        misturador_Gaveta_L.timeScale = -1
        misturador_Gaveta_R.timeScale = -1
        misturador_Porta_L.timeScale = -1
        misturador_Porta_R.timeScale = -1
        misturador_Livro_0.timeScale = -1
        misturador_Livro_1.timeScale = -1
        misturador_Livro_2.timeScale = -1
        misturador_Livro_3.timeScale = -1
        misturador_Livro_4.timeScale = -1
        misturador_Livro_5.timeScale = -1
        misturador_Livro_6.timeScale = -1
        misturador_Livro_7.timeScale = -1
        misturador_Livro_8.timeScale = -1
        misturador_Livro_9.timeScale = -1

        // Garantir que cada animação não se repete automaticamente
        acao_Portatil.setLoop(THREE.LoopOnce)
        acao_Gaveta_L.setLoop(THREE.LoopOnce)
        acao_Gaveta_R.setLoop(THREE.LoopOnce)
        acao_Porta_L.setLoop(THREE.LoopOnce)
        acao_Porta_R.setLoop(THREE.LoopOnce)
        acao_Livro_0.setLoop(THREE.LoopOnce)
        acao_Livro_1.setLoop(THREE.LoopOnce)
        acao_Livro_2.setLoop(THREE.LoopOnce)
        acao_Livro_3.setLoop(THREE.LoopOnce)
        acao_Livro_4.setLoop(THREE.LoopOnce)
        acao_Livro_5.setLoop(THREE.LoopOnce)
        acao_Livro_6.setLoop(THREE.LoopOnce)
        acao_Livro_7.setLoop(THREE.LoopOnce)
        acao_Livro_8.setLoop(THREE.LoopOnce)
        acao_Livro_9.setLoop(THREE.LoopOnce)

        // Fixar cada animação no último frame destas
        acao_Portatil.clampWhenFinished = true
        acao_Gaveta_L.clampWhenFinished = true
        acao_Gaveta_R.clampWhenFinished = true
        acao_Porta_L.clampWhenFinished = true
        acao_Porta_R.clampWhenFinished = true
        acao_Livro_0.clampWhenFinished = true
        acao_Livro_1.clampWhenFinished = true
        acao_Livro_2.clampWhenFinished = true
        acao_Livro_3.clampWhenFinished = true
        acao_Livro_4.clampWhenFinished = true
        acao_Livro_5.clampWhenFinished = true
        acao_Livro_6.clampWhenFinished = true
        acao_Livro_7.clampWhenFinished = true
        acao_Livro_8.clampWhenFinished = true
        acao_Livro_9.clampWhenFinished = true

        // Inserir os objetos nos vetores correspondentes
        vime.push(cena.getObjectByName("Cube015_1"))
        vime.push(cena.getObjectByName("Cube019_1"))

        medidas.push(cena.getObjectByName("Cylinder002"))
        medidas.push(cena.getObjectByName("Cylinder003"))
        medidas.push(cena.getObjectByName("Cylinder004"))
        medidas.push(cena.getObjectByName("Cylinder005"))
        medidas.push(cena.getObjectByName("Plane002"))
        medidas.push(cena.getObjectByName("Plane003"))
        medidas.push(cena.getObjectByName("Plane004"))
        medidas.push(cena.getObjectByName("Plane005"))

        decoracao.push(cena.getObjectByName("Lampshade_1"))
        decoracao.push(cena.getObjectByName("Cactus"))
        decoracao.push(cena.getObjectByName("Cylinder"))
        decoracao.push(cena.getObjectByName("Cylinder001"))
        decoracao.push(cena.getObjectByName("Torus"))
        decoracao.push(cena.getObjectByName("Plane001"))
        decoracao.push(cena.getObjectByName("Armature"))
        decoracao.push(cena.getObjectByName("Plant"))
        decoracao.push(cena.getObjectByName("10266_Books_Literature_L3"))
        decoracao.push(cena.getObjectByName("Folder1"))
        decoracao.push(cena.getObjectByName("Folder2"))
        decoracao.push(cena.getObjectByName("Folder1001"))
        decoracao.push(cena.getObjectByName("Cylinder006"))
        decoracao.push(cena.getObjectByName("CylinderLivro"))
        decoracao.push(cena.getObjectByName("PlaneLivro000"))
        decoracao.push(cena.getObjectByName("PlaneLivro001"))
        decoracao.push(cena.getObjectByName("PlaneLivro002"))
        decoracao.push(cena.getObjectByName("PlaneLivro003"))
        decoracao.push(cena.getObjectByName("PlaneLivro004"))
        decoracao.push(cena.getObjectByName("PlaneLivro005"))
        decoracao.push(cena.getObjectByName("PlaneLivro006"))
        decoracao.push(cena.getObjectByName("PlaneLivro007"))
        decoracao.push(cena.getObjectByName("PlaneLivro008"))
        decoracao.push(cena.getObjectByName("PlaneLivro009"))

        madeira.push(cena.getObjectByName("Tampo"))
        madeira.push(cena.getObjectByName("Cube003"))
        madeira.push(cena.getObjectByName("Cube003_1"))
        madeira.push(cena.getObjectByName("Cube021"))
        madeira.push(cena.getObjectByName("Cube021_1"))
        madeira.push(cena.getObjectByName("Pés"))
        madeira.push(cena.getObjectByName("Tampo_2"))
        madeira.push(cena.getObjectByName("Cube004"))
        madeira.push(cena.getObjectByName("Cube004_1"))
        madeira.push(cena.getObjectByName("Cube015"))
        madeira.push(cena.getObjectByName("Cube019"))

        elementos.push(cena.getObjectByName("PlaneLivro006"))
        elementos.push(cena.getObjectByName("Lampshade_1"))
        elementos.push(cena.getObjectByName("Cylinder006"))
        elementos.push(cena.getObjectByName("Cactus"))
        elementos.push(cena.getObjectByName("Cylinder"))
        elementos.push(cena.getObjectByName("Torus"))
        elementos.push(cena.getObjectByName("Armature"))
        elementos.push(cena.getObjectByName("Plant"))
        elementos.push(cena.getObjectByName("Tampo"))
        elementos.push(cena.getObjectByName("Cube003"))
        elementos.push(cena.getObjectByName("Cube021"))
        elementos.push(cena.getObjectByName("Tampo_2"))
        elementos.push(cena.getObjectByName("Cube004"))
        elementos.push(cena.getObjectByName("Cube015"))
        elementos.push(cena.getObjectByName("Cube019"))
        elementos.push(cena.getObjectByName("Cube015_1"))
        elementos.push(cena.getObjectByName("Cube019_1"))

        cena.getObjectByName("Plane001").material.roughness=0.9 // Alterar a refletividade de alguns objetos
        cena.getObjectByName("Circle001").material.roughness=1
        cena.getObjectByName("Plane006").material.roughness=0.8
        cena.getObjectByName("PlaneLivro009").material.roughness=0.8
        cena.getObjectByName("Cylinder007").material.roughness=1
        cena.getObjectByName("Cylinder007").material.metalness=0.5

        // Guardar os valores dos atríbutos dos materiais originais
        madeira_Original = cena.getObjectByName("Tampo").material
        vime_Original = cena.getObjectByName("Cube015_1").material

        // Esconder o fundo e chão de madeira, vísiveis apenas após "click" no botão "Fundo"
        cena.getObjectByName("Cylinder007").visible = false
        cena.getObjectByName("Plane006").visible = false
        cena.getObjectByName("Circle001").visible = false

        // Ativar sombra emitida pela luz principal
        cena.getObjectById(17).castShadow = true

        // Ativar sombra emitida e recebida por todas as "Meshes"
        cena.traverse(function (elemento) {
            if (elemento.isMesh) {
                elemento.castShadow = true
                elemento.receiveShadow = true
            }
        })

        // Esconder as medidas da secretária
        for (let i = 0; i < medidas.length; i++) {
            medidas[i].visible = false
        }
    }
)

//-------------Funções Gerais--------------------------------------------------------------------

function animar() {
    requestAnimationFrame(animar)  // Agendar animar para o próximo animation frame

    // Associação de cada AnimationMixer ao progresso do respetivo relógio 
    misturador_Portatil.update(relogio_Portatil.getDelta())
    misturador_Gaveta_L.update(relogio_Gaveta_L.getDelta())
    misturador_Gaveta_R.update(relogio_Gaveta_R.getDelta())
    misturador_Porta_L.update(relogio_Porta_L.getDelta())
    misturador_Porta_R.update(relogio_Porta_R.getDelta())
    misturador_Livro_0.update(relogio_Livro_0.getDelta())
    misturador_Livro_1.update(relogio_Livro_1.getDelta())
    misturador_Livro_2.update(relogio_Livro_2.getDelta())
    misturador_Livro_3.update(relogio_Livro_3.getDelta())
    misturador_Livro_4.update(relogio_Livro_4.getDelta())
    misturador_Livro_5.update(relogio_Livro_5.getDelta())
    misturador_Livro_6.update(relogio_Livro_6.getDelta())
    misturador_Livro_7.update(relogio_Livro_7.getDelta())
    misturador_Livro_8.update(relogio_Livro_8.getDelta())
    misturador_Livro_9.update(relogio_Livro_9.getDelta())

    delta += relogio.getDelta()    // Acumula tempo que passou desde a ultima chamada de getDelta

    if (delta < latencia_minima)   // Não exceder a taxa de atualização máxima definida
        return

    renderer.render(cena, camara)
    delta = delta % latencia_minima // Atualizar delta com o excedente
}


let luzPonto2      // Ponto de iluminação traseira
let luzPonto3      // Ponto de luz do candeeiro
let luzDirecional

function luzes(cena) {
    const luzAmbiente = new THREE.AmbientLight("white")
    cena.add(luzAmbiente)

    const luzPonto = new THREE.PointLight("white")
    luzPonto.position.set(0, 6, 6)
    luzPonto.intensity = 10
    cena.add(luzPonto)

    // Ponto de luz extra para luminosidade da retaguarda da secretária
    luzPonto2 = new THREE.PointLight("white")
    luzPonto2.position.set(-3, 1, -2)
    luzPonto2.intensity = 10
    cena.add(luzPonto2)

    //luzPonto3 = new THREE.PointLight(0xFFFF00)
    luzPonto3 = new THREE.PointLight(0xFFC594)
    luzPonto3.position.set(-0.485644, 0.32609, -0.192354)
    luzPonto3.intensity = 0
    cena.add(luzPonto3)

    luzDirecional = new THREE.DirectionalLight("white")
    luzDirecional.position.set(1, 1, 1.5) //aponta na direção de (0, 0, 0)
    luzDirecional.intensity = 8
    // Tratamento da qualidade da sombra
    luzDirecional.shadow.mapSize = new THREE.Vector2(1024 * 2, 1024 * 2)
    luzDirecional.shadow.camera.far = 40
    luzDirecional.shadow.bias = -0.0005
    cena.add(luzDirecional)
}


window.onclick = function (evento) {
    let limites = evento.target.getBoundingClientRect()

    rato.x = (evento.clientX - limites.left) / parseInt(meuCanvas.style.width) * 2 - 1
    rato.y = -(evento.clientY - limites.top) / parseInt(meuCanvas.style.height) * 2 + 1
    pegarPrimeiro()
}


function pegarPrimeiro() {
    raycaster.setFromCamera(rato, camara)

    // Interseção dos diversos objetos para iniciação das animações correspondentes
    let intersected = raycaster.intersectObjects(elementos)
    if (intersected.length > 0 && (intersected[0].object.name.includes('Lampshade_1')
        || intersected[0].object.name.includes('Cylinder006'))) {
        lamp()
        return
    }
    if (intersected.length > 0 && intersected[0].object.name.includes('Cube008')) {
        notebook()
        return
    }
    if (intersected.length > 0 && intersected[0].object.name.includes('Cube003')) {
        gavEsq()
        return
    }
    if (intersected.length > 0 && intersected[0].object.name.includes('Cube021')) {
        gavDir()
        return
    }
    if (intersected.length > 0 && intersected[0].object.name.includes('Cube019')) {
        porEsq()
        return
    }
    if (intersected.length > 0 && intersected[0].object.name.includes('Cube015')) {
        porDir()
        return
    }
    if (intersected.length > 0 && intersected[0].object.name.includes('PlaneLivro006')) {
        livro()
    }
}

//-------------Funções relacionadas com Botões---------------------------------------------------

// Esconder/Mostrar fundo alternativo
function fundoF() {
    cena.getObjectByName("Cylinder007").visible = !cena.getObjectByName("Cylinder007").visible
    cena.getObjectByName("Plane006").visible = !cena.getObjectByName("Plane006").visible
    cena.getObjectByName("Circle001").visible = !cena.getObjectByName("Circle001").visible
    cena.getObjectByName("Circle").visible = !cena.getObjectByName("Circle").visible
}

// Esconder/Mostrar decoração
function hide() {
    luzPonto3.intensity = 0
    luzDirecional.intensity = 10
    for (let i = 0; i < decoracao.length; i++) {
        decoracao[i].visible = !decoracao[i].visible
    }
}

// Esconder/Mostrar medidas
function medidasF() {
    for (let i = 0; i < medidas.length; i++) {
        medidas[i].visible = !medidas[i].visible
    }
}

//-------------Funções de alteração de texturas-----------------------------------------------------

function nogueiraF() {
    let nogueira = textureLoader.load('model+texturas/texturas/nogueira.jpg')
    nogueira.colorSpace = THREE.SRGBColorSpace
    let nogueiraMat = new THREE.MeshPhysicalMaterial({  // Mapeamento da textura
        map: nogueira
    })
    for (let i = 0; i < madeira.length; i++) {
        madeira[i].material = nogueiraMat
        madeira[i].material.metalness = 0.6
        madeira[i].material.roughness = 0.6
    }
}

function cerejeiraF() {
    for (let i = 0; i < madeira.length; i++) {
        madeira[i].material = madeira_Original
    }
}

function mognoF() {
    let mogno = textureLoader.load('model+texturas/texturas/mogno.jpg')
    mogno.colorSpace = THREE.SRGBColorSpace
    let mognoMat = new THREE.MeshPhysicalMaterial({
        map: mogno
    })
    for (let i = 0; i < madeira.length; i++) {
        madeira[i].material = mognoMat
        madeira[i].material.metalness = 0.6
        madeira[i].material.roughness = 0.6
    }
}

function vime1F() {
    cena.getObjectByName("Cube015_1").material = vime_Original
    cena.getObjectByName("Cube019_1").material = vime_Original
}

function vime2F() {
    let vime2 = textureLoader.load('model+texturas/texturas/wicker2.jpg')
    vime2.colorSpace = THREE.SRGBColorSpace
    let vime2Mat = new THREE.MeshStandardMaterial({
        map: vime2
    })
    for (let i = 0; i < vime.length; i++) {
        vime[i].material = vime2Mat
        vime[i].material.metalness = 0.6
        vime[i].material.roughness = 0.6
    }
}

function vime3F() {
    let vime3 = textureLoader.load('model+texturas/texturas/wicker3.jpg')
    vime3.colorSpace = THREE.SRGBColorSpace
    let vime3Mat = new THREE.MeshStandardMaterial({
        map: vime3
    })
    for (let i = 0; i < vime.length; i++) {
        vime[i].material = vime3Mat
        vime[i].material.metalness = 0.6
        vime[i].material.roughness = 0.6
    }
}

//-------------Funções relacionadas com Animações-----------------------------------------------

function gavEsq() {
    misturador_Gaveta_L.timeScale = -misturador_Gaveta_L.timeScale  // Inverter animação
    acao_Gaveta_L.paused = false
    acao_Gaveta_L.play()
}

function gavDir() {
    misturador_Gaveta_R.timeScale = -misturador_Gaveta_R.timeScale
    acao_Gaveta_R.paused = false
    acao_Gaveta_R.play()
}

function notebook() {
    misturador_Portatil.timeScale = -misturador_Portatil.timeScale
    acao_Portatil.paused = false
    acao_Portatil.play()
}

function livro() {
    misturador_Livro_0.timeScale = -misturador_Livro_0.timeScale
    misturador_Livro_1.timeScale = -misturador_Livro_1.timeScale
    misturador_Livro_2.timeScale = -misturador_Livro_2.timeScale
    misturador_Livro_3.timeScale = -misturador_Livro_3.timeScale
    misturador_Livro_4.timeScale = -misturador_Livro_4.timeScale
    misturador_Livro_5.timeScale = -misturador_Livro_5.timeScale
    misturador_Livro_6.timeScale = -misturador_Livro_6.timeScale
    misturador_Livro_7.timeScale = -misturador_Livro_7.timeScale
    misturador_Livro_8.timeScale = -misturador_Livro_8.timeScale
    misturador_Livro_9.timeScale = -misturador_Livro_9.timeScale

    acao_Livro_0.paused = false
    acao_Livro_1.paused = false
    acao_Livro_2.paused = false
    acao_Livro_3.paused = false
    acao_Livro_4.paused = false
    acao_Livro_5.paused = false
    acao_Livro_6.paused = false
    acao_Livro_7.paused = false
    acao_Livro_8.paused = false
    acao_Livro_9.paused = false

    acao_Livro_0.play()
    acao_Livro_1.play()
    acao_Livro_2.play()
    acao_Livro_3.play()
    acao_Livro_4.play()
    acao_Livro_5.play()
    acao_Livro_6.play()
    acao_Livro_7.play()
    acao_Livro_8.play()
    acao_Livro_9.play()
}

function porEsq() {
    misturador_Porta_L.timeScale = -misturador_Porta_L.timeScale
    acao_Porta_L.paused = false
    acao_Porta_L.play()
}

function porDir() {
    misturador_Porta_R.timeScale = -misturador_Porta_R.timeScale
    acao_Porta_R.paused = false
    acao_Porta_R.play()
}

function lamp() {
    if (decoracao[0].visible == 0) {  // Se candeeiro não está visível, sair
        return
    }
    if (luzPonto3.intensity == 0) {   // Se luz da lampada está apagada acende, senão apaga
        luzPonto3.intensity = 1
        luzPonto2.intensity = 0
        luzDirecional.intensity = 0
    }
    else {
        luzPonto3.intensity = 0
        luzPonto2.intensity = 10
        luzDirecional.intensity = 8
    }
}

luzes(cena)
animar()