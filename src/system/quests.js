export class QuestSystem {
  constructor(){this.feathers=0;this.activeBeacons=new Set();this.hats=[];this.mainGoal='Activate the four ancient Wind Beacons';}
  activateBeacon(id){this.activeBeacons.add(id);if(this.activeBeacons.size===4)this.mainGoal='The mist has lifted. Find the path to Starlight Sanctum.';}
  completeFetchQuest(reward=2,hat=null){this.feathers+=reward;if(hat)this.hats.push(hat);}
  get sanctumUnlocked(){return this.activeBeacons.size===4;}
}