// 日期导航切换功能
document.querySelectorAll('.nav-day').forEach(day => {
    day.addEventListener('click', function () {
        // 更新导航激活状态
        document.querySelectorAll('.nav-day').forEach(d => {
            d.classList.remove('active');
        });
        this.classList.add('active');

        // 隐藏所有日程容器
        document.querySelectorAll('.schedule-container').forEach(container => {
            container.style.display = 'none';
        });

        // 显示选中的日程
        const dayId = this.getAttribute('data-day');
        document.getElementById(dayId).style.display = 'block';
    });
});

// 初始化页面时显示第一天日程
document.getElementById('day1').style.display = 'block';
