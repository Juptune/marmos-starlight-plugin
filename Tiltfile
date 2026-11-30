local_resource(
    'build plugin',
    serve_cmd=['pnpm', 'watch'],
    serve_dir='./plugin'
)

local_resource(
    'serve dogfood',
    serve_cmd=['pnpm', 'dev'],
    serve_dir='./dogfood',
    deps=['./plugin/dist/']
)