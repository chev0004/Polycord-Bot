module.exports = {
  apps: [
    {
      name: "polycord-bot",
      script: "./dist/index.js",
      watch: true,
      ignore_watch: ["node_modules", ".git", "*.log", "logs/", "src/"],
      watch_options: {
        followSymlinks: false,
      },
    },
  ],
};
