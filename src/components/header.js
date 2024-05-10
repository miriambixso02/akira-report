const ADDRESS = "http://localhost:3000/Akira-slide/"

export default function Header() {
  return (
    <header id="header" class="row">
      <div class="column column-100">
        <a href={`${ADDRESS}home`}><button>Home</button></a>
        <a href={`${ADDRESS}preproduction`}><button>Preproduction</button></a>
        <a href={`${ADDRESS}production`}><button>Production</button></a>
        <a href={`${ADDRESS}postproduction`}><button>Postproduction</button></a>

      </div>
    </header>
  )
}