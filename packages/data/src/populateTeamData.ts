import getTeamsFromEspn from './api/getTeamsFromEspn.js';
import normalizeTeamNames from './utils/normalizeTeamNames.js';

const populateTeamData = async (teamArray) => {
	console.log(`populating team data for ${teamArray.map((x) => `${x}`)}`);
	const espnTeamData = await getTeamsFromEspn();

	// teams in team array for which espn returns no data
	const noData = [];

	const teamData = teamArray.map((team) => {
		const espnTeam = espnTeamData.find((espnTeam) => espnTeam.name === normalizeTeamNames(team));
		console.log(espnTeam);
		console.log(team);
		if (espnTeam) return { ...espnTeam, name: team };
		noData.push(team);
		return { name: team };
	});

	return { teamData, noData };
};
export default populateTeamData;
