1. npm i
2. npm init -y
3. npm i
4. vue creat vue-app
5. git push -u origin main
6. git checkout -b develop 创建develop分支并切换到develop

# Jar_Music 简介
使用vue3搭建
开发环境：node v20.13.1, npm 10.5.2
nvm的使用: nvm list 查看已有的node版本号
          node -v 查看正在使用的node版本号
          nvm use 版本号 使用该版本号的node

```sh
  # 使用pnpm 替代 npm
  1. npm install pnpm

  # 构建过程中可能出现 Windows 拦截禁止脚本运行
  npm : 无法加载文件 D:\node\npm.ps1，因为在此系统上禁止运行脚本。有关详细信息，请参阅 https:/go.microsoft.com/fwlink/?LinkID=135170 中的 about_Execution_Policies。 所在位置 行:1 字符: 1 + npm install -g pnpm + ~~~     + CategoryInfo          : SecurityErro

  # 执行
  # 方案1
  Set-ExecutionPolicy Unrestricted
  # 方案2 当前用户已经修改过策略，直接覆盖
  Set-ExecutionPolicy Unrestricted
```