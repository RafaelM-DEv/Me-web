module.exports = {
    apps: [
        {
            name: "metrics",
            script: "./node_modules/next/dist/bin/next",
            args: "start",
            instances: "max",
            exec_mode: "cluster",
            watch: true,
            ignore_watch: ["node_modules", "logs"],
            env: {
                NODE_ENV: "production",
            },
            port: 3002,
        },
    ],
};
