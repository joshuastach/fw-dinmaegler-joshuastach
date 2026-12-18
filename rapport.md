# Joshua Alexander Simon Stach
https://github.com/joshuastach/fw-dinmaegler-joshuastach 
Brugernavn: Test123
adgangskode: 123123

## Startede ud med at lave opret bruger og derefer login. Det bliv lavet først så vis jeg skulle bruge brugeren data til noget releteret med boliger kunne jeg lave det samt med bolig

## Opret Bruger
"action" function fra bruger/opret,
er en function som opretter en bruger og sender vigtige strings til api'et ved hjælp af serverFetch function.

useStateAction er en hook som lader os update state ved brug af actions.
når en action er blevet gjort bliver action function kaldt, og den får så den sidste state, men i denne her tilfælde bliver "prevState" ikke brugt.
action function bliver brugt til at sende 3, strings.
vi kalder disse strings med const name, email, password.
validater dem, ved hjælp af "zod" eller z som er et biblotek som hjælper med at validate.

validated bliver tjekket vis det er godt så køre det forbi if statement og prøver at køre en fetch til api'et med validated's data
bliver det godkendt af api'et så redirecter den til login
vis det mislykkes køre den catch og fanger fejlen.


## Login
loginAction function fra bruger/login bliver brugt til at få token fra api'et.


## Cookie



## CSS


## Boliger

## Kort lille note
Jeg vil bare lige sige at denne her sidste uge vi har haft til at arbejde med denne opgave har været 
lidt svært at forholde sig. pludslig besked med at brian har været syg, til han vil give os besked omkring onsdag og torsdag til ikke at få noget som helst at vide til det. vi havde heller ikke en lærer halvdelen af dagen i onsdag, og skulle selv få fat i en lære og fortælle omkring det.
Følt det var lidt vigtig at sige, også fordi det har påvirket lidt hvor hvidt jeg kunne arbejde på denne her projekt plus det har også stresset mig lidt ud.
(kommer også til at arbejdt videre på denne projekt i ferien på en seperat branch vis det skulle sige noget)