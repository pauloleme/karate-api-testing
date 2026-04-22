@SmokeTest
Feature: Pokemon API Testing - 50 Complete Test Cases (Corrigido v2)

  Background:
    * def header = read('classpath:services/support/config/headers.yaml')
    * def urlConfig = read('classpath:services/support/config/basicURL.yaml')
    * def realUrl = urlConfig.qa.realUrl
    * url realUrl
    # CORREÇÃO: Invocar o .js como função para obter o objeto
    * def pokemonData = read('classpath:services/pokemon/data/pokemonData.js')()

  # ============================================
  # GRUPO 1: TESTES BÁSICOS DE STATUS (Casos 1-5)
  # ============================================

  @TestCase1 @Basic @Status
  Scenario: get ditto - basic status check
    Given path '/pokemon/ditto'
    And headers header.headers
    When method get
    Then status 200

  @TestCase2 @Basic @Status
  Scenario: get pikachu - basic status check
    Given path '/pokemon/pikachu'
    And headers header.headers
    When method get
    Then status 200

  @TestCase3 @Basic @Status
  Scenario: get bulbasaur - basic status check
    Given path '/pokemon/bulbasaur'
    And headers header.headers
    When method get
    Then status 200

  @TestCase4 @Basic @Status
  Scenario: get charmander - basic status check
    Given path '/pokemon/charmander'
    And headers header.headers
    When method get
    Then status 200

  @TestCase5 @Basic @Status
  Scenario: get squirtle - basic status check
    Given path '/pokemon/squirtle'
    And headers header.headers
    When method get
    Then status 200

  # ============================================
  # GRUPO 2: VALIDAÇÃO DE NOME (Casos 6-10)
  # ============================================

  @TestCase6 @Validation @Name
  Scenario: validate ditto name
    Given path '/pokemon/ditto'
    And headers header.headers
    When method get
    Then status 200
    And response.name == 'ditto'

  @TestCase7 @Validation @Name
  Scenario: validate pikachu name
    Given path '/pokemon/pikachu'
    And headers header.headers
    When method get
    Then status 200
    And response.name == 'pikachu'

  @TestCase8 @Validation @Name
  Scenario: validate bulbasaur name
    Given path '/pokemon/bulbasaur'
    And headers header.headers
    When method get
    Then status 200
    And response.name == 'bulbasaur'

  @TestCase9 @Validation @Name
  Scenario: validate charmander name
    Given path '/pokemon/charmander'
    And headers header.headers
    When method get
    Then status 200
    And response.name == 'charmander'

  @TestCase10 @Validation @Name
  Scenario: validate squirtle name
    Given path '/pokemon/squirtle'
    And headers header.headers
    When method get
    Then status 200
    And response.name == 'squirtle'

  # ============================================
  # GRUPO 3: VALIDAÇÃO DE ID (Casos 11-15)
  # ============================================

  @TestCase11 @Validation @Id
  Scenario: validate bulbasaur id
    Given path '/pokemon/bulbasaur'
    And headers header.headers
    When method get
    Then status 200
    And response.id == 1

  @TestCase12 @Validation @Id
  Scenario: validate charmander id
    Given path '/pokemon/charmander'
    And headers header.headers
    When method get
    Then status 200
    And response.id == 4

  @TestCase13 @Validation @Id
  Scenario: validate squirtle id
    Given path '/pokemon/squirtle'
    And headers header.headers
    When method get
    Then status 200
    And response.id == 7

  @TestCase14 @Validation @Id
  Scenario: validate pikachu id
    Given path '/pokemon/pikachu'
    And headers header.headers
    When method get
    Then status 200
    And response.id == 25

  @TestCase15 @Validation @Id
  Scenario: validate eevee id
    Given path '/pokemon/eevee'
    And headers header.headers
    When method get
    Then status 200
    And response.id == 133

  # ============================================
  # GRUPO 4: VALIDAÇÃO DE TIPOS (Casos 16-20)
  # ============================================

  @TestCase16 @Validation @Types
  Scenario: validate pikachu type
    Given path '/pokemon/pikachu'
    And headers header.headers
    When method get
    Then status 200
    And response.types[0].type.name == 'electric'

  @TestCase17 @Validation @Types
  Scenario: validate bulbasaur types
    Given path '/pokemon/bulbasaur'
    And headers header.headers
    When method get
    Then status 200
    And response.types[0].type.name == 'grass'
    And response.types[1].type.name == 'poison'

  @TestCase18 @Validation @Types
  Scenario: validate charmander type
    Given path '/pokemon/charmander'
    And headers header.headers
    When method get
    Then status 200
    And response.types[0].type.name == 'fire'

  @TestCase19 @Validation @Types
  Scenario: validate squirtle type
    Given path '/pokemon/squirtle'
    And headers header.headers
    When method get
    Then status 200
    And response.types[0].type.name == 'water'

  @TestCase20 @Validation @Types
  Scenario: validate eevee type
    Given path '/pokemon/eevee'
    And headers header.headers
    When method get
    Then status 200
    And response.types[0].type.name == 'normal'

  # ============================================
  # GRUPO 5: VALIDAÇÃO DE SPRITES (Casos 21-25)
  # ============================================

  @TestCase21 @Validation @Sprites
  Scenario: validate pikachu sprites exist
    Given path '/pokemon/pikachu'
    And headers header.headers
    When method get
    Then status 200
    And response.sprites.front_default != null
    And response.sprites.back_default != null

  @TestCase22 @Validation @Sprites
  Scenario: validate bulbasaur sprites exist
    Given path '/pokemon/bulbasaur'
    And headers header.headers
    When method get
    Then status 200
    And response.sprites.front_default != null
    And response.sprites.back_default != null

  @TestCase23 @Validation @Sprites
  Scenario: validate charmander sprites exist
    Given path '/pokemon/charmander'
    And headers header.headers
    When method get
    Then status 200
    And response.sprites.front_default != null
    And response.sprites.back_default != null

  @TestCase24 @Validation @Sprites
  Scenario: validate squirtle sprites exist
    Given path '/pokemon/squirtle'
    And headers header.headers
    When method get
    Then status 200
    And response.sprites.front_default != null
    And response.sprites.back_default != null

  @TestCase25 @Validation @Sprites
  Scenario: validate eevee sprites exist
    Given path '/pokemon/eevee'
    And headers header.headers
    When method get
    Then status 200
    And response.sprites.front_default != null
    And response.sprites.back_default != null

  # ============================================
  # GRUPO 6: VALIDAÇÃO DE ESTATÍSTICAS (Casos 26-30)
  # ============================================

  @TestCase26 @Validation @Stats
  Scenario: validate pikachu stats
    Given path '/pokemon/pikachu'
    And headers header.headers
    When method get
    Then status 200
    And response.stats[0].base_stat == 35
    And response.stats[0].stat.name == 'hp'
    And response.stats[5].base_stat == 90
    And response.stats[5].stat.name == 'speed'

  @TestCase27 @Validation @Stats
  Scenario: validate bulbasaur stats
    Given path '/pokemon/bulbasaur'
    And headers header.headers
    When method get
    Then status 200
    And response.stats[0].base_stat == 45
    And response.stats[0].stat.name == 'hp'
    And response.stats[3].base_stat == 65
    And response.stats[3].stat.name == 'special-attack'

  @TestCase28 @Validation @Stats
  Scenario: validate charmander stats
    Given path '/pokemon/charmander'
    And headers header.headers
    When method get
    Then status 200
    And response.stats[1].base_stat == 52
    And response.stats[1].stat.name == 'attack'
    And response.stats[4].base_stat == 50
    And response.stats[4].stat.name == 'special-defense'

  @TestCase29 @Validation @Stats
  Scenario: validate squirtle stats
    Given path '/pokemon/squirtle'
    And headers header.headers
    When method get
    Then status 200
    And response.stats[2].base_stat == 65
    And response.stats[2].stat.name == 'defense'
    And response.stats[5].base_stat == 43
    And response.stats[5].stat.name == 'speed'

  @TestCase30 @Validation @Stats
  Scenario: validate eevee stats
    Given path '/pokemon/eevee'
    And headers header.headers
    When method get
    Then status 200
    And response.stats[0].base_stat == 55
    And response.stats[0].stat.name == 'hp'
    And response.stats[4].base_stat == 65
    And response.stats[4].stat.name == 'special-defense'

  # ============================================
  # GRUPO 7: VALIDAÇÃO DE HABILIDADES (Casos 31-35)
  # ============================================

  @TestCase31 @Validation @Abilities
  Scenario: validate pikachu abilities
    Given path '/pokemon/pikachu'
    And headers header.headers
    When method get
    Then status 200
    And response.abilities[0].ability.name == 'static'
    And response.abilities[0].is_hidden == false
    And response.abilities[1].ability.name == 'lightning-rod'
    And response.abilities[1].is_hidden == true

  @TestCase32 @Validation @Abilities
  Scenario: validate bulbasaur abilities
    Given path '/pokemon/bulbasaur'
    And headers header.headers
    When method get
    Then status 200
    And response.abilities[0].ability.name == 'overgrow'
    And response.abilities[0].is_hidden == false
    And response.abilities[1].ability.name == 'chlorophyll'
    And response.abilities[1].is_hidden == true

  @TestCase33 @Validation @Abilities
  Scenario: validate charmander abilities
    Given path '/pokemon/charmander'
    And headers header.headers
    When method get
    Then status 200
    And response.abilities[0].ability.name == 'blaze'
    And response.abilities[0].is_hidden == false
    And response.abilities[1].ability.name == 'solar-power'
    And response.abilities[1].is_hidden == true

  @TestCase34 @Validation @Abilities
  Scenario: validate squirtle abilities
    Given path '/pokemon/squirtle'
    And headers header.headers
    When method get
    Then status 200
    And response.abilities[0].ability.name == 'torrent'
    And response.abilities[0].is_hidden == false
    And response.abilities[1].ability.name == 'rain-dish'
    And response.abilities[1].is_hidden == true

  @TestCase35 @Validation @Abilities
  Scenario: validate eevee abilities
    Given path '/pokemon/eevee'
    And headers header.headers
    When method get
    Then status 200
    And response.abilities[0].ability.name == 'run-away'
    And response.abilities[0].is_hidden == false
    And response.abilities[1].ability.name == 'adaptability'
    And response.abilities[1].is_hidden == false
    And response.abilities[2].ability.name == 'anticipation'
    And response.abilities[2].is_hidden == true

  # ============================================
  # GRUPO 8: VALIDAÇÃO COMPLETA COM DATA (Casos 36-40)
  # ============================================

  @TestCase36 @Validation @Complete
  Scenario: validate all pikachu fields
    Given path '/pokemon/pikachu'
    And headers header.headers
    When method get
    Then status 200
    And response.id == pokemonData.pikachu.id
    And response.name == 'pikachu'
    And response.base_experience == pokemonData.pikachu.base_experience
    And response.height == pokemonData.pikachu.height
    And response.weight == pokemonData.pikachu.weight
    And response.is_default == true
    And response.order == pokemonData.pikachu.order
    And response.types[0].type.name == pokemonData.pikachu.types[0].type.name
    And response.sprites.front_default != null
    And response.sprites.back_default != null

  @TestCase37 @Validation @Complete
  Scenario: validate all bulbasaur fields
    Given path '/pokemon/bulbasaur'
    And headers header.headers
    When method get
    Then status 200
    And response.id == pokemonData.bulbasaur.id
    And response.name == 'bulbasaur'
    And response.base_experience == pokemonData.bulbasaur.base_experience
    And response.height == pokemonData.bulbasaur.height
    And response.weight == pokemonData.bulbasaur.weight
    And response.is_default == true
    And response.order == pokemonData.bulbasaur.order
    And response.types[0].type.name == pokemonData.bulbasaur.types[0].type.name
    And response.types[1].type.name == pokemonData.bulbasaur.types[1].type.name
    And response.sprites.front_default != null
    And response.sprites.back_default != null

  @TestCase38 @Validation @Complete
  Scenario: validate all charmander fields
    Given path '/pokemon/charmander'
    And headers header.headers
    When method get
    Then status 200
    And response.id == pokemonData.charmander.id
    And response.name == 'charmander'
    And response.base_experience == pokemonData.charmander.base_experience
    And response.height == pokemonData.charmander.height
    And response.weight == pokemonData.charmander.weight
    And response.is_default == true
    And response.order == pokemonData.charmander.order
    And response.types[0].type.name == pokemonData.charmander.types[0].type.name
    And response.sprites.front_default != null
    And response.sprites.back_default != null

  @TestCase39 @Validation @Complete
  Scenario: validate all squirtle fields
    Given path '/pokemon/squirtle'
    And headers header.headers
    When method get
    Then status 200
    And response.id == pokemonData.squirtle.id
    And response.name == 'squirtle'
    And response.base_experience == pokemonData.squirtle.base_experience
    And response.height == pokemonData.squirtle.height
    And response.weight == pokemonData.squirtle.weight
    And response.is_default == true
    And response.order == pokemonData.squirtle.order
    And response.types[0].type.name == pokemonData.squirtle.types[0].type.name
    And response.sprites.front_default != null
    And response.sprites.back_default != null

  @TestCase40 @Validation @Complete
  Scenario: validate all eevee fields
    Given path '/pokemon/eevee'
    And headers header.headers
    When method get
    Then status 200
    And response.id == pokemonData.eevee.id
    And response.name == 'eevee'
    And response.base_experience == pokemonData.eevee.base_experience
    And response.height == pokemonData.eevee.height
    And response.weight == pokemonData.eevee.weight
    And response.is_default == true
    And response.order == pokemonData.eevee.order
    And response.types[0].type.name == pokemonData.eevee.types[0].type.name
    And response.sprites.front_default != null
    And response.sprites.back_default != null

  # ============================================
  # GRUPO 9: CENÁRIOS COM ERRO (Casos 41-45)
  # ============================================

  @TestCase41 @Error @Negative
  Scenario: get non-existent pokemon returns 404
    Given path '/pokemon/invalidpokemon123'
    And headers header.headers
    When method get
    Then status 404

  @TestCase42 @Error @Negative
  Scenario: get pokemon list endpoint returns 200 with results array
    Given path '/pokemon'
    And headers header.headers
    When method get
    Then status 200
    And response.count > 0
    And match response.results == '#[_ > 0]'
    And match each response.results contains { name: '#string', url: '#string' }

  @TestCase43 @Error @Negative
  Scenario: validate wrong name comparison
    Given path '/pokemon/pikachu'
    And headers header.headers
    When method get
    Then status 200
    And response.name != 'pikachuu'
    And response.name != 'Pikachu'

  @TestCase44 @Error @Negative
  Scenario: validate wrong id comparison
    Given path '/pokemon/pikachu'
    And headers header.headers
    When method get
    Then status 200
    And response.id != 999
    And response.id != 26

  @TestCase45 @Error @Negative
  Scenario: validate wrong type comparison
    Given path '/pokemon/pikachu'
    And headers header.headers
    When method get
    Then status 200
    And response.types[0].type.name != 'water'
    And response.types[0].type.name != 'fire'

  # ============================================
  # GRUPO 10: TESTES DE PERFORMANCE E ESTRUTURA (Casos 46-50)
  # ============================================

  @TestCase46 @Performance @Structure
  Scenario: validate response time for pikachu
    Given path '/pokemon/pikachu'
    And headers header.headers
    When method get
    Then status 200
    And assert responseTime < 3000

  @TestCase47 @Performance @Structure
  Scenario: validate response structure for bulbasaur
    Given path '/pokemon/bulbasaur'
    And headers header.headers
    When method get
    Then status 200
    And match response contains { id: '#number', name: '#string', base_experience: '#number', height: '#number', weight: '#number' }
    And match response.types == '#array'
    And match response.stats == '#array'
    And match response.abilities == '#array'
    And match response.sprites == '#object'

  @TestCase48 @Performance @Structure
  Scenario: validate response structure for charmander
    Given path '/pokemon/charmander'
    And headers header.headers
    When method get
    Then status 200
    And match response contains { id: '#number', name: '#string', base_experience: '#number', height: '#number', weight: '#number' }
    And match response.types == '#array'
    And match response.stats == '#array'
    And match response.abilities == '#array'
    And match response.sprites == '#object'

  @TestCase49 @Performance @Structure
  Scenario: validate response structure for squirtle
    Given path '/pokemon/squirtle'
    And headers header.headers
    When method get
    Then status 200
    And match response contains { id: '#number', name: '#string', base_experience: '#number', height: '#number', weight: '#number' }
    And match response.types == '#array'
    And match response.stats == '#array'
    And match response.abilities == '#array'
    And match response.sprites == '#object'

  @TestCase50 @Performance @Structure
  Scenario: validate response structure for eevee
    Given path '/pokemon/eevee'
    And headers header.headers
    When method get
    Then status 200
    And match response contains { id: '#number', name: '#string', base_experience: '#number', height: '#number', weight: '#number' }
    And match response.types == '#array'
    And match response.stats == '#array'
    And match response.abilities == '#array'
    And match response.sprites == '#object'
