-- 订单表
CREATE TABLE orders (
    -- 订单ID，主键自增
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    
    -- 订单编号，唯一标识
    order_no VARCHAR(50) NOT NULL UNIQUE COMMENT '订单编号',
    
    -- 用户ID
    user_id BIGINT NOT NULL COMMENT '用户ID',
    
    -- 订单总金额
    total_amount DECIMAL(10, 2) NOT NULL COMMENT '订单总金额',
    
    -- 订单状态：0-待支付，1-已支付，2-已发货，3-已完成，4-已取消
    status TINYINT NOT NULL DEFAULT 0 COMMENT '订单状态：0待支付 1已支付 2已发货 3已完成 4已取消',
    
    -- 收货人姓名
    receiver_name VARCHAR(50) NOT NULL COMMENT '收货人姓名',
    
    -- 收货人电话
    receiver_phone VARCHAR(20) NOT NULL COMMENT '收货人电话',
    
    -- 收货地址
    receiver_address VARCHAR(200) NOT NULL COMMENT '收货地址',
    
    -- 订单备注
    remark VARCHAR(500) COMMENT '订单备注',
    
    -- 创建时间
    create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    
    -- 更新时间
    update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='订单表';

-- 订单商品表（一个订单包含多个商品）
CREATE TABLE order_item (
    -- 订单商品ID，主键自增
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    
    -- 订单ID，外键关联orders表
    order_id BIGINT NOT NULL COMMENT '订单ID',
    
    -- 商品ID
    product_id BIGINT NOT NULL COMMENT '商品ID',
    
    -- 商品名称
    product_name VARCHAR(100) NOT NULL COMMENT '商品名称',
    
    -- 商品图片
    product_image VARCHAR(200) COMMENT '商品图片',
    
    -- 商品单价
    price DECIMAL(10, 2) NOT NULL COMMENT '商品单价',
    
    -- 购买数量
    quantity INT NOT NULL COMMENT '购买数量',
    
    -- 小计金额
    subtotal DECIMAL(10, 2) NOT NULL COMMENT '小计金额',
    
    -- 创建时间
    create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='订单商品表';

-- 插入测试数据
INSERT INTO orders (order_no, user_id, total_amount, status, receiver_name, receiver_phone, receiver_address, remark) VALUES
('ORD20240614001', 1, 1698.00, 1, '张三', '13800138000', '北京市朝阳区建国路88号', '请尽快发货'),
('ORD20240614002', 1, 399.00, 0, '张三', '13800138000', '北京市朝阳区建国路88号', ''),
('ORD20240614003', 2, 958.00, 2, '李四', '13900139000', '上海市浦东新区世纪大道100号', '周末请勿打扰');

INSERT INTO order_item (order_id, product_id, product_name, product_image, price, quantity, subtotal) VALUES
(1, 1, '智能手表 Pro', 'https://via.placeholder.com/100x100?text=Watch', 1299.00, 1, 1299.00),
(1, 6, '移动电源 20000mAh', 'https://via.placeholder.com/100x100?text=PowerBank', 159.00, 2, 318.00),
(1, 8, '数据线套装', 'https://via.placeholder.com/100x100?text=Cable', 79.00, 1, 79.00),
(2, 2, '无线蓝牙耳机', 'https://via.placeholder.com/100x100?text=Earbuds', 399.00, 1, 399.00),
(3, 3, '机械键盘 RGB', 'https://via.placeholder.com/100x100?text=Keyboard', 699.00, 1, 699.00),
(3, 5, '便携蓝牙音箱', 'https://via.placeholder.com/100x100?text=Speaker', 459.00, 1, 459.00);
