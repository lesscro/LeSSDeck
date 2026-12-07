# Following PhoneBox upstream

LeSSDeck never installs a PhoneBox release by itself (`/api/update/apply` answers 409). The agent still checks
`ersinkoc/phonebox` every 6 hours and announces a newer release: a card in Overview, a button in the top bar, the
changelog in Settings › Updates.

Review before merging:

```powershell
git fetch upstream --tags
git log --oneline HEAD..upstream/main          # what changed
git diff --stat HEAD...upstream/main           # which files
git diff HEAD...upstream/main -- agent/PhoneBox.Agent/settings.html   # where it meets our redesign
git checkout -b merge-upstream-<version> lessdeck
git merge upstream/main                        # resolve, test, then fast-forward lessdeck
```

After the merge, raise `<Version>` in `agent/PhoneBox.Agent/PhoneBox.Agent.csproj` to the merged PhoneBox release: it is the
base the update check compares against. `AppPaths.ForkVersion` is LeSSDeck's own number.
