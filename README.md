# game-feel

A Claude Code skill that gives the actions in your game weight.

Claude reads an action as four beats: effort, contact, reaction and aftermath. It finds the one that is missing, then adds wind-ups, hit stop, flinches, debris and recoil. It is told to leave your speeds, damage and art alone unless you ask.

## Install

In Claude Code:

```text
/plugin marketplace add tjagithub/game-feel
/plugin install game-feel@game-feel
```

## Use

> The hammer feels like a pool noodle. Give it real weight, but keep the damage and swing time as they are.

Shake and flashes can make some players ill, so ask for a setting that turns them down.

## Does it work?

This is an early version with little evidence. One person played three tiny games without knowing which version was which, and picked the skill's version as heavier in all three. Some of those versions also had more detailed art, which may have helped. The rule about leaving art alone was added afterwards and has not been tested. The skill used about 40% more tokens than Claude without it.

An earlier draft won only one game of three, and was rebuilt. All six test games are in [`skills/game-feel/evals`](skills/game-feel/evals).

## Credit

Most of the method is from Masahiro Sakurai's YouTube channel, [Masahiro Sakurai on Creating Games](https://www.youtube.com/@sora_sakurai_en), read from automatic captions and put into our own words. The [source list](skills/game-feel/references/sources.md) says which video backs each part and which rules are additions. This project is unofficial.

## License

[MIT](LICENSE)
