# Creative software without its window

Options come from each project's own documentation, read on 2026-12-24. Only the FFmpeg lines were run here (8.1.2); the other programs were not installed. Check `--help` of your version before relying on an option.

| Program | Batch use | Watch for |
| :--- | :--- | :--- |
| [Blender](https://docs.blender.org/manual/en/latest/advanced/command_line/arguments.html) | `blender --background --factory-startup --python-exit-code 1 scene.blend --render-output //out_ --render-frame 1` | Arguments run in order, so output and format come before the render option. Without `--python-exit-code`, a failing script can still end with 0. Scripts inside files are off by default (`--disable-autoexec`); leave them off |
| [GIMP](https://www.gimp.org/man/gimp.html) | `gimp-console --batch '<script>' --quit`, with `--batch-interpreter` to choose the language | Script-Fu is the default interpreter. `--no-fonts` starts faster but disables text. Procedures differ between versions 2 and 3 |
| [Inkscape](https://inkscape.org/doc/inkscape-man.html) | `inkscape in.svg --export-type=png --export-dpi=300 --export-filename=out.png`; edits with `--actions="…"` | `--export-overwrite` replaces the input file. `--action-list` prints the actions your version has |
| [Krita](https://docs.krita.org/en/reference_manual/linux_command_line.html) | `krita in.kra --export --export-filename out.png`; `--export-sequence` for animation | A file without animation exports no sequence |
| [LibreOffice](https://help.libreoffice.org/latest/en-US/text/shared/guide/start_parameters.html) | `soffice --headless --convert-to pdf --outdir out in.odt` | Without `--outdir` the result lands in the current folder. Missing fonts change the layout, so check every page |
| [MLT](https://www.mltframework.org/docs/melt/) (Kdenlive, Shotcut) | `melt project.mlt -consumer avformat:out.mp4 vcodec=libx264 acodec=aac` | Uses the filters installed with this copy of MLT; compare with a render from the editor |
| [FFmpeg](https://ffmpeg.org/ffmpeg-filters.html) | `ffmpeg -i in.mov -vf "…" out.mp4` | See below |
| [Audacity](https://manual.audacityteam.org/man/scripting.html) | Commands through `mod-script-pipe`, with the application open | Off by default. Its manual warns that it weakens security: not on a server or a shared computer |
| [OBS Studio](https://github.com/obsproject/obs-websocket/blob/master/docs/generated/protocol.md) | The obs-websocket protocol | Keep authentication on. A script that starts a stream publishes: ask first |

## FFmpeg filter notes

- `concat` takes streams in segment order: `[v0][a0][v1][a1]concat=n=2:v=1:a=1`. Every segment needs the same number of streams of each type.
- A filter may appear more than once in a chain. `eq=brightness=0.1,eq=saturation=1.2` works; one `eq` with both values is shorter and avoids a second conversion.
- The defaults of `eq` are brightness 0, contrast 1 and saturation 1, so a percentage from another tool needs conversion.
- A web MP4 needs its index at the front: `-movflags +faststart` ([video skill](../../video-editing-and-post-production/SKILL.md)).
