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
    }
    softwaresystem__2 = softwareSystem "Software System 2" "A software system" "Software System"
    person__1 -> softwaresystem__1 "Uses"
    Professionnel -> person__1 "Uses"
    Explorer -> softwaresystem__1 "Uses"
  }

}
