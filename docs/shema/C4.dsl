workspace "Name" "Description" {

  !identifiers hierarchical

  model {
    Explorer = person "Explorer" "Voyage pour découvrir les métiers"
    Professionnel = person "Professionnel" "Présent son métier"
    person__1 = person "Person" "A person who uses the system" "Person"
    softwaresystem__1 = softwareSystem "Software System" {
      description "A software system"
      tags "Robot"
      softwaresystem__1__container = container "API" {
        tags "Api"
      }
      softwaresystem__1__container__1 = container "Web App" {
        tags "WebApp"
      }
      softwaresystem__1__container__2 = container "Database" {
        tags "Database"
      }
      softwaresystem__1__container__3 = container "Storage" {
        tags "Storage"
      }
      softwaresystem__1__container__1 -> softwaresystem__1__container "Uses"
      softwaresystem__1__container__1 -> softwaresystem__1__container__2 "Uses"
      softwaresystem__1__container__3 -> softwaresystem__1__container__1 "Uses"
      softwaresystem__1__container__4 = container "Generic Container" {
        tags "Database"
      }
    }
    softwaresystem__2 = softwareSystem "Software System 2" "A software system" "Software System"
    softwaresystem__3 = softwareSystem "Software System 3" "A software system" "Software System"
    person__2 = person "Elhabib" "A person who uses the system" "Person,_el.person__2"
    person__1 -> softwaresystem__1 "Uses"
    Professionnel -> person__1 "Uses"
    Explorer -> softwaresystem__1 "Uses"
    person__2 -> softwaresystem__3 "Uses"
  }

  views {
    themes "themes/c4-plantuml-blue-new/theme.json" "themes/c4-plantuml-violet/theme.json"
    styles {
      element "_el.person__2" {
        shape "Person"
      }
    }
  }

}
