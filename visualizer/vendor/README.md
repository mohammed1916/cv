The pinned `@visualizer/local-studio` tarball is built from `packages/studio` in the
`visualizer-vscode` repository. It includes one runtime and renderer for both hosts.
It is source code packaged with `npm pack`, not a compiled opaque binary.
Current source: extension commit `bea45b0` (SDK/package 0.1.0). Extension host
integration and local-main preservation have separate commits in that repository.

To update from an inspected extension checkout:

```powershell
cd ../visualizer-vscode
npm run build:studio
npm pack ./packages/studio --pack-destination ../visualizer/vendor
cd ../visualizer
npm install ./vendor/visualizer-local-studio-0.1.0.tgz
npm run prepare:studio
```

Commit the tarball, lockfile and source commit reference together. No absolute paths,
GitHub runtime fetch or package registry publication are required. Generated
`public/studio` files are ignored and recreated by the dev/build lifecycle.
