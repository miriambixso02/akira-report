const ADDRESS = "http://miriambixso02.github.io/akira-report/"

export default function Header() {
  return (
    <header id="header" class="row">
      <div class="column column-80 column-offset-10 header-nav">
        <a href={`${ADDRESS}`}><button>Home</button></a>
        <a href={`${ADDRESS}preproduction`}><button>Preproduction</button></a>
        <a href={`${ADDRESS}production`}><button>Production</button></a>
        <a href={`${ADDRESS}postproduction`}><button>Postproduction</button></a>
      </div>
    </header>
  )
}