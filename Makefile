.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara506 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara506 demo

grafico:
	./bin/ara506 grafico > assets/grafico.svg

serve:
	./bin/ara506 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara506 grafico > /tmp/ara506-grafico-check.svg
	diff assets/grafico.svg /tmp/ara506-grafico-check.svg
	./bin/ara506 demo > /dev/null
	./bin/ara506 orcamento exemplo/obra.json > /dev/null

clean:
	rm -rf node_modules dist
