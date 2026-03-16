# 部署脚本

echo "🚀 AI导航 - GitHub Pages 部署脚本"
echo "================================"
echo ""

# 检查 git
echo "📦 检查 Git..."
if ! command -v git &> /dev/null; then
    echo "❌ Git 未安装，请先安装 Git"
    exit 1
fi
echo "✅ Git 已安装"

# 检查是否在正确的目录
if [ ! -f "index.html" ]; then
    echo "❌ 请在 ai-nav-site 目录下运行此脚本"
    exit 1
fi

# 获取 GitHub 用户名
echo ""
read -p "请输入你的 GitHub 用户名: " USERNAME
if [ -z "$USERNAME" ]; then
    echo "❌ 用户名不能为空"
    exit 1
fi

REPO_NAME="ai-nav"
echo ""
echo "📋 部署信息:"
echo "   用户名: $USERNAME"
echo "   仓库名: $REPO_NAME"
echo ""

# 初始化 git
echo "🔧 初始化 Git 仓库..."
git init

# 添加所有文件
echo "📁 添加文件..."
git add .

# 提交
echo "💾 提交更改..."
git commit -m "Initial commit: AI导航网站"

# 添加远程仓库
echo "🔗 添加远程仓库..."
git remote add origin "https://github.com/$USERNAME/$REPO_NAME.git"

echo ""
echo "✅ 本地准备完成！"
echo ""
echo "接下来请按以下步骤操作："
echo ""
echo "1. 访问 https://github.com/new 创建新仓库"
echo "   - 仓库名称: $REPO_NAME"
echo "   - 公开/私有: 建议选择 Public"
echo "   - 不要勾选 README 初始化"
echo ""
echo "2. 创建完成后，运行以下命令推送代码："
echo "   git push -u origin main"
echo "   (如果是 master 分支，则使用: git push -u origin master)"
echo ""
echo "3. 启用 GitHub Pages："
echo "   - 进入仓库 → Settings → Pages"
echo "   - Source 选择 'Deploy from a branch'"
echo "   - Branch 选择 'main'，文件夹选择 '/ (root)'"
echo "   - 点击 Save"
echo ""
echo "4. 等待几分钟后，访问:"
echo "   https://$USERNAME.github.io/$REPO_NAME"
echo ""
