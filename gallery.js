// Stages contain only Generation I species; Eevee's final stage is branched.
export const families = [
  [['bulbasaur'], ['ivysaur'], ['venusaur']],
  [['charmander'], ['charmeleon'], ['charizard']],
  [['squirtle'], ['wartortle'], ['blastoise']],
  [['caterpie'], ['metapod'], ['butterfree']],
  [['weedle'], ['kakuna'], ['beedrill']],
  [['pidgey'], ['pidgeotto'], ['pidgeot']],
  [['rattata'], ['raticate']],
  [['spearow'], ['fearow']],
  [['ekans'], ['arbok']],
  [['pikachu'], ['raichu']],
  [['sandshrew'], ['sandslash']],
  [['nidoran-f'], ['nidorina'], ['nidoqueen']],
  [['nidoran-m'], ['nidorino'], ['nidoking']],
  [['clefairy'], ['clefable']],
  [['vulpix'], ['ninetales']],
  [['jigglypuff'], ['wigglytuff']],
  [['zubat'], ['golbat']],
  [['oddish'], ['gloom'], ['vileplume']],
  [['paras'], ['parasect']],
  [['venonat'], ['venomoth']],
  [['diglett'], ['dugtrio']],
  [['meowth'], ['persian']],
  [['psyduck'], ['golduck']],
  [['mankey'], ['primeape']],
  [['growlithe'], ['arcanine']],
  [['poliwag'], ['poliwhirl'], ['poliwrath']],
  [['abra'], ['kadabra'], ['alakazam']],
  [['machop'], ['machoke'], ['machamp']],
  [['bellsprout'], ['weepinbell'], ['victreebel']],
  [['tentacool'], ['tentacruel']],
  [['geodude'], ['graveler'], ['golem']],
  [['ponyta'], ['rapidash']],
  [['slowpoke'], ['slowbro']],
  [['magnemite'], ['magneton']],
  [['farfetchd']],
  [['doduo'], ['dodrio']],
  [['seel'], ['dewgong']],
  [['grimer'], ['muk']],
  [['shellder'], ['cloyster']],
  [['gastly'], ['haunter'], ['gengar']],
  [['onix']],
  [['drowzee'], ['hypno']],
  [['krabby'], ['kingler']],
  [['voltorb'], ['electrode']],
  [['exeggcute'], ['exeggutor']],
  [['cubone'], ['marowak']],
  [['hitmonlee']],
  [['hitmonchan']],
  [['lickitung']],
  [['koffing'], ['weezing']],
  [['rhyhorn'], ['rhydon']],
  [['chansey']],
  [['tangela']],
  [['kangaskhan']],
  [['horsea'], ['seadra']],
  [['goldeen'], ['seaking']],
  [['staryu'], ['starmie']],
  [['mr-mime']],
  [['scyther']],
  [['jynx']],
  [['electabuzz']],
  [['magmar']],
  [['pinsir']],
  [['tauros']],
  [['magikarp'], ['gyarados']],
  [['lapras']],
  [['ditto']],
  [['eevee'], ['vaporeon', 'jolteon', 'flareon']],
  [['porygon']],
  [['omanyte'], ['omastar']],
  [['kabuto'], ['kabutops']],
  [['aerodactyl']],
  [['snorlax']],
  [['articuno']],
  [['zapdos']],
  [['moltres']],
  [['dratini'], ['dragonair'], ['dragonite']],
  [['mewtwo']],
  [['mew']],
];

export const title = value => value.split('-').map(word => word[0].toUpperCase() + word.slice(1)).join(' ');
const names = { 'nidoran-f': 'Nidoran ♀', 'nidoran-m': 'Nidoran ♂', 'mr-mime': 'Mr. Mime', farfetchd: 'Farfetch’d' };
export const nameOf = slug => names[slug] || title(slug);

export function groupImages(images, query = '', selectedType = '') {
  const search = query.trim().toLowerCase();
  return families.flatMap(stages => {
    const slugs = stages.flat();
    if (!slugs.some(slug => `${nameOf(slug)} ${slug}`.toLowerCase().includes(search))) return [];
    const members = images.filter(image => slugs.includes(image.slug));
    return [...new Set(members.map(image => image.type))].sort()
      .filter(type => !selectedType || type === selectedType)
      .map(type => ({
        root: slugs[0], type,
        stages: stages.map(stage => stage.map(slug => ({
          slug, name: nameOf(slug),
          images: members.filter(image => image.slug === slug && image.type === type),
        }))),
      }));
  });
}
