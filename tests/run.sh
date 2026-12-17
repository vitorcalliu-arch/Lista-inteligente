npm run build >/tmp/build.log 2>&1 || { tail -15 /tmp/build.log; exit 1; }
npm test --silent || exit 1
node_modules/.bin/vite preview --port 4173 --strictPort >/dev/null 2>&1 & P=$!; sleep 3; r=0
for t in tests/e2e*.py; do echo "== $t"; python3 $t 2>&1 | tail -8; [ ${PIPESTATUS[0]} = 0 ] || r=1; done
kill $P; exit $r
