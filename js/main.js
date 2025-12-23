/**
 * 后台管理系统 JavaScript 文件
 * 包含页面导航、数据管理、搜索功能等
 */

// Mock 数据
const mockData = {
    // 产品列表数据
    products: [
        {
            id: 1,
            vendorSku: 'VEN-SKU-001',
            asin: 'B08ABC123D',
            name: 'Wireless Bluetooth Headphones',
            vendorCode: 'VC001',
            productType: 'Electronics'
        },
        {
            id: 2,
            vendorSku: 'VEN-SKU-002',
            asin: 'B08DEF456G',
            name: 'Cotton T-Shirt Premium Quality',
            vendorCode: 'VC002',
            productType: 'Clothing'
        },
        {
            id: 3,
            vendorSku: 'VEN-SKU-003',
            asin: 'B08GHI789J',
            name: 'JavaScript Programming Guide',
            vendorCode: 'VC003',
            productType: 'Books'
        },
        {
            id: 4,
            vendorSku: 'VEN-SKU-004',
            asin: 'B08KLM012N',
            name: 'Smart Home Security Camera',
            vendorCode: 'VC004',
            productType: 'Electronics'
        },
        {
            id: 5,
            vendorSku: 'VEN-SKU-005',
            asin: 'B08OPQ345R',
            name: 'Ceramic Coffee Mug Set',
            vendorCode: 'VC005',
            productType: 'Home'
        },
        {
            id: 6,
            vendorSku: 'VEN-SKU-006',
            asin: 'B08STU678V',
            name: 'Yoga Mat Premium',
            vendorCode: 'VC006',
            productType: 'Sports'
        }
    ],

    // 通知列表数据
    notifications: [
        {
            id: 1,
            sku: 'VEN-SKU-001',
            sellerId: 'SELLER123',
            name: 'Price Update Notification',
            notificationType: 'PRICE_CHANGE',
            eventTime: '2024-12-19 10:30:00',
            payload: '{"oldPrice": 99.99, "newPrice": 89.99, "currency": "USD"}'
        },
        {
            id: 2,
            sku: 'VEN-SKU-002',
            sellerId: 'SELLER124',
            name: 'Inventory Update',
            notificationType: 'INVENTORY_UPDATE',
            eventTime: '2024-12-19 09:15:00',
            payload: '{"quantity": 150, "location": "US-EAST-1"}'
        },
        {
            id: 3,
            sku: 'VEN-SKU-003',
            sellerId: 'SELLER125',
            name: 'Review Posted',
            notificationType: 'REVIEW_POSTED',
            eventTime: '2024-12-19 08:45:00',
            payload: '{"rating": 5, "reviewId": "R1ABC123", "verified": true}'
        },
        {
            id: 4,
            sku: 'VEN-SKU-004',
            sellerId: 'SELLER126',
            name: 'Order Fulfillment',
            notificationType: 'ORDER_FULFILLMENT',
            eventTime: '2024-12-19 07:20:00',
            payload: '{"orderId": "ORD-12345", "status": "shipped", "trackingNumber": "1Z123456789"}'
        },
        {
            id: 5,
            sku: 'VEN-SKU-005',
            sellerId: 'SELLER127',
            name: 'Listing Status Change',
            notificationType: 'LISTING_STATUS',
            eventTime: '2024-12-18 16:30:00',
            payload: '{"status": "active", "reason": "approved"}'
        }
    ],

    // Work Order数据
    workOrders: [
        {
            id: 1,
            title: 'Upload Product Demo Video for Wireless Headphones',
            status: 'Pending',
            createdAt: '2024-12-18 14:30:00',
            createdBy: 'John Smith',
            closedBy: null,
            updatedAt: '2024-12-19 09:15:00',
            cancelReason: null,
            selectedProductId: 1, // 关联产品ID
            hasVideo: true,
            hasImages: { FRNT: true, SIDE: true, BACK: false }
        },
        {
            id: 2,
            title: 'Update FRNT/SIDE/BACK Images for Cotton T-Shirt',
            status: 'Draft',
            createdAt: '2024-12-17 16:20:00',
            createdBy: 'Alice Johnson',
            closedBy: null,
            updatedAt: '2024-12-17 16:20:00',
            cancelReason: null,
            selectedProductId: 2,
            hasVideo: false,
            hasImages: { FRNT: true, SIDE: true, BACK: true }
        },
        {
            id: 3,
            title: 'Complete Media Package - Video + Images for Smart Camera',
            status: 'Closed',
            createdAt: '2024-12-15 10:00:00',
            createdBy: 'Mike Wilson',
            closedBy: 'Sarah Brown',
            updatedAt: '2024-12-16 15:30:00',
            cancelReason: null,
            selectedProductId: 4,
            hasVideo: true,
            hasImages: { FRNT: true, SIDE: true, BACK: true }
        },
        {
            id: 4,
            title: 'Upload How-to Video for JavaScript Programming Guide',
            status: 'Cancelled',
            createdAt: '2024-12-14 11:45:00',
            createdBy: 'David Lee',
            closedBy: null,
            updatedAt: '2024-12-15 08:20:00',
            cancelReason: 'Content strategy changed, video format not suitable for books',
            selectedProductId: 3,
            hasVideo: true,
            hasImages: { FRNT: false, SIDE: false, BACK: false }
        },
        {
            id: 5,
            title: 'Add Product Overview Images for Coffee Mug Set',
            status: 'Pending',
            createdAt: '2024-12-19 08:00:00',
            createdBy: 'Emma Davis',
            closedBy: null,
            updatedAt: '2024-12-19 08:00:00',
            cancelReason: null,
            selectedProductId: 5,
            hasVideo: false,
            hasImages: { FRNT: true, SIDE: false, BACK: false }
        },
        {
            id: 6,
            title: 'Upload Unboxing Video + Full Image Set for Yoga Mat',
            status: 'Draft',
            createdAt: '2024-12-19 11:30:00',
            createdBy: 'Tom Anderson',
            closedBy: null,
            updatedAt: '2024-12-19 11:30:00',
            cancelReason: null,
            selectedProductId: 6,
            hasVideo: true,
            hasImages: { FRNT: true, SIDE: true, BACK: true }
        }
    ]
};

// 主应用类
class AdminApp {
    constructor() {
        this.currentPage = 'listing-products';
        this.filteredProducts = [...mockData.products];
        this.filteredNotifications = [...mockData.notifications];
        this.filteredWorkOrders = [...mockData.workOrders];
        this.selectedProduct = null;
        this.currentWorkOrder = null;
        this.selectedCancelWorkOrderId = null;

        // 产品选择分页
        this.currentPage_products = 1;
        this.pageSize = 20;
        this.filteredProductSelection = [...mockData.products];

        this.init();
    }

    init() {
        console.log('🚀 后台管理系统初始化');
        this.setupNavigation();
        this.setupSearch();
        this.setupModals();
        this.setupProductActions();
        this.setupWorkOrderActions();
        this.loadProductTable();
        this.loadNotificationTable();
        this.loadWorkOrderTable();
        this.showPage('listing-products');
    }

    // 设置导航
    setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetPage = link.getAttribute('data-page');
                this.showPage(targetPage);

                // 更新导航状态
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            });
        });
    }

    // 显示指定页面
    showPage(pageId) {
        // 隐藏所有页面
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });

        // 显示指定页面
        const targetPage = document.getElementById(`${pageId}-page`);
        if (targetPage) {
            targetPage.classList.add('active');
            this.currentPage = pageId;
            console.log(`切换到页面: ${pageId}`);
        }

        // 如果离开创建工单页面，重置相关状态
        if (pageId !== 'create-work-order') {
            this.resetWorkOrderCreation();
        }
    }

    // 重置工单创建状态
    resetWorkOrderCreation() {
        this.selectedProduct = null;

        // 隐藏ASIN显示
        const asinDisplay = document.getElementById('asin-display');
        if (asinDisplay) {
            asinDisplay.style.display = 'none';
        }

        // 隐藏Tab容器
        const mediaTabs = document.getElementById('media-tabs');
        if (mediaTabs) {
            mediaTabs.style.display = 'none';
        }

        // 显示no-selection状态
        const noSelection = document.querySelector('.no-selection');
        if (noSelection) {
            noSelection.style.display = 'flex';
        }

        // 清除产品选择
        const tbody = document.getElementById('products-selection-tbody');
        if (tbody) {
            tbody.querySelectorAll('tr').forEach(r => r.classList.remove('selected'));
        }

        // 重置工单标题
        const titleInput = document.getElementById('work-order-title');
        if (titleInput) {
            titleInput.value = '';
        }

        // 重置视频状态
        const uploadedPreview = document.getElementById('uploaded-video-preview');
        const uploadArea = document.querySelector('.video-upload-area');
        if (uploadedPreview) uploadedPreview.style.display = 'none';
        if (uploadArea) uploadArea.style.display = 'block';

        // 重置视频表单
        this.resetVideoForm();

        // 重置图片上传
        this.resetImageUploads();
    }

    // 重置图片上传状态
    resetImageUploads() {
        const imageBoxes = document.querySelectorAll('.image-upload-box');
        imageBoxes.forEach(box => {
            const placeholder = box.querySelector('.upload-placeholder');
            const fileInput = box.querySelector('input[type="file"]');
            if (placeholder) {
                placeholder.innerHTML = `
                    <i class="fas fa-cloud-upload-alt"></i>
                    <p>Upload Image</p>
                    <small>JPG, PNG, WEBP</small>
                `;
            }
            if (fileInput) {
                fileInput.value = '';
            }
        });
    }

    // 设置预览页面
    setupPreviewPage() {
        // 返回列表按钮
        const backToListBtn = document.getElementById('back-to-list-btn');
        backToListBtn?.addEventListener('click', () => {
            this.showPage('work-order');
        });

        // 设置预览页面的Tab切换
        this.setupPreviewTabs();

        // 设置预览页面的产品选择功能
        this.setupPreviewProductSelection();

        // 设置预览页面的分页功能
        this.setupPreviewPagination();
    }

    // 设置预览页面Tab切换
    setupPreviewTabs() {
        const previewTabButtons = document.querySelectorAll('#preview-media-tabs .tab-btn');
        const previewTabContents = document.querySelectorAll('#preview-media-tabs .tab-content');

        previewTabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const targetTab = button.getAttribute('data-tab');

                // 移除所有活动状态
                previewTabButtons.forEach(btn => btn.classList.remove('active'));
                previewTabContents.forEach(content => content.classList.remove('active'));

                // 激活选中的tab
                button.classList.add('active');
                document.getElementById(`${targetTab}-tab`).classList.add('active');
            });
        });
    }

    // 预览Work Order
    previewWorkOrder(workOrderId) {
        const workOrder = mockData.workOrders.find(wo => wo.id === workOrderId);
        if (!workOrder) {
            this.showMessage('Work Order not found', 'error');
            return;
        }

        // 获取关联的产品
        const product = mockData.products.find(p => p.id === workOrder.selectedProductId);
        if (!product) {
            this.showMessage('Associated product not found', 'error');
            return;
        }

        // 保存当前预览的工单信息
        this.currentPreviewWorkOrder = workOrder;

        // 切换到预览页面
        this.showPage('preview-work-order');

        // 填充Work Order信息
        this.populatePreviewData(workOrder, product);

        // 设置状态相关的操作按钮
        this.setupPreviewActions(workOrder);
    }

    // 填充预览数据
    populatePreviewData(workOrder, product) {
        // 填充标题
        const titleInput = document.getElementById('preview-work-order-title');
        if (titleInput) {
            titleInput.value = workOrder.title;
        }

        // 初始化产品列表
        this.loadPreviewProductTable();
        this.updatePreviewPaginationInfo();

        // 自动选中工单关联的产品
        this.selectAndHighlightPreviewProduct(product);
    }

    // 选中并高亮显示工单关联的产品
    selectAndHighlightPreviewProduct(product) {
        // 检查产品是否在当前页面中，如果不在，需要跳转到相应页面
        const productIndex = this.filteredPreviewProducts.findIndex(p => p.id === product.id);
        if (productIndex >= 0) {
            // 计算产品所在的页面
            const targetPage = Math.ceil((productIndex + 1) / this.previewPageSize);

            if (targetPage !== this.currentPreviewPage) {
                // 如果产品不在当前页面，跳转到目标页面
                this.currentPreviewPage = targetPage;
                this.loadPreviewProductTable();
                this.updatePreviewPaginationInfo();
            }

            // 延迟选中产品，确保表格已加载
            setTimeout(() => {
                // 找到产品对应的行并高亮显示
                const tbody = document.getElementById('preview-products-selection-tbody');
                if (tbody) {
                    const rows = tbody.querySelectorAll('tr');
                    const startIndex = (this.currentPreviewPage - 1) * this.previewPageSize;
                    const rowIndex = productIndex - startIndex;

                    if (rows[rowIndex]) {
                        rows[rowIndex].click(); // 触发点击事件来选中产品
                    }
                }
            }, 100);
        } else {
            // 如果产品不在过滤列表中，直接选中
            this.selectPreviewProduct(product);
        }
    }

    // 更新图片预览状态
    updateImagePreviewStatus(hasImages) {
        const positions = ['FRNT', 'SIDE', 'BACK'];

        positions.forEach(position => {
            const statusElement = document.querySelector(`.image-status[data-position="${position}"]`);
            if (statusElement) {
                const isUploaded = hasImages[position];
                const icon = statusElement.querySelector('.status-icon i');

                if (isUploaded) {
                    statusElement.classList.remove('not-uploaded');
                    statusElement.classList.add('uploaded');
                    icon.className = 'fas fa-check';
                } else {
                    statusElement.classList.remove('uploaded');
                    statusElement.classList.add('not-uploaded');
                    icon.className = 'fas fa-times';
                }
            }
        });
    }

    // 更新视频预览状态
    updateVideoPreviewStatus(hasVideo) {
        const videoStatus = document.getElementById('preview-video-status');
        if (videoStatus) {
            const icon = videoStatus.querySelector('.status-icon i');
            const text = videoStatus.querySelector('p');

            if (hasVideo) {
                videoStatus.classList.remove('not-uploaded');
                videoStatus.classList.add('uploaded');
                icon.className = 'fas fa-check';
                text.textContent = 'Video uploaded';
            } else {
                videoStatus.classList.remove('uploaded');
                videoStatus.classList.add('not-uploaded');
                icon.className = 'fas fa-times';
                text.textContent = 'No video uploaded';
            }
        }
    }

    // 设置预览页面操作按钮
    setupPreviewActions(workOrder) {
        const actionsContainer = document.getElementById('preview-header-actions');
        if (!actionsContainer) return;

        // 保留返回按钮，清除其他按钮
        const backBtn = document.getElementById('back-to-list-btn');
        const buttonsHtml = this.generatePreviewActionButtons(workOrder);

        // 重构按钮容器
        actionsContainer.innerHTML = `
            <button class="btn btn-outline" id="back-to-list-btn">
                <i class="fas fa-arrow-left"></i>
                Back to List
            </button>
            ${buttonsHtml}
        `;

        // 重新绑定返回按钮事件
        const newBackBtn = document.getElementById('back-to-list-btn');
        newBackBtn?.addEventListener('click', () => {
            this.showPage('work-order');
        });
    }

    // 生成预览页面操作按钮
    generatePreviewActionButtons(workOrder) {
        const buttons = [];

        switch (workOrder.status) {
            case 'Draft':
                buttons.push(`<button class="btn btn-success" onclick="app.submitWorkOrder(${workOrder.id})">
                    <i class="fas fa-paper-plane"></i> Submit
                </button>`);
                buttons.push(`<button class="btn btn-danger" onclick="app.deleteWorkOrder(${workOrder.id})">
                    <i class="fas fa-trash"></i> Delete
                </button>`);
                break;

            case 'Pending':
                buttons.push(`<button class="btn btn-success" onclick="app.completeWorkOrder(${workOrder.id})">
                    <i class="fas fa-check"></i> Complete
                </button>`);
                buttons.push(`<button class="btn btn-warning" onclick="app.showCancelWorkOrderModal(${workOrder.id})">
                    <i class="fas fa-times"></i> Cancel
                </button>`);
                break;

            case 'Closed':
            case 'Cancelled':
                // 已完成或已取消的工单不显示操作按钮
                break;
        }

        return buttons.join(' ');
    }

    // 设置预览页面产品选择功能
    setupPreviewProductSelection() {
        const asinSkuSearch = document.getElementById('preview-product-asin-sku-search');
        const vendorFilter = document.getElementById('preview-vendor-code-filter');

        const searchProducts = () => {
            const searchTerm = asinSkuSearch?.value.toLowerCase().trim() || '';
            const vendorCode = vendorFilter?.value || '';

            this.filteredPreviewProducts = mockData.products.filter(product => {
                const matchesAsinSku = !searchTerm ||
                    product.asin.toLowerCase().includes(searchTerm) ||
                    product.vendorSku.toLowerCase().includes(searchTerm);
                const matchesVendor = !vendorCode || product.vendorCode === vendorCode;
                return matchesAsinSku && matchesVendor;
            });

            this.currentPreviewPage = 1;
            this.loadPreviewProductTable();
            this.updatePreviewPaginationInfo();
        };

        asinSkuSearch?.addEventListener('input', searchProducts);
        vendorFilter?.addEventListener('change', searchProducts);

        // 初始化过滤产品列表
        this.filteredPreviewProducts = [...mockData.products];
        this.currentPreviewPage = 1;
        this.previewPageSize = 10;
    }

    // 设置预览页面分页功能
    setupPreviewPagination() {
        const prevBtn = document.getElementById('preview-prev-page-btn');
        const nextBtn = document.getElementById('preview-next-page-btn');

        prevBtn?.addEventListener('click', () => {
            if (this.currentPreviewPage > 1) {
                this.currentPreviewPage--;
                this.loadPreviewProductTable();
                this.updatePreviewPaginationInfo();
            }
        });

        nextBtn?.addEventListener('click', () => {
            const totalPages = Math.ceil(this.filteredPreviewProducts.length / this.previewPageSize);
            if (this.currentPreviewPage < totalPages) {
                this.currentPreviewPage++;
                this.loadPreviewProductTable();
                this.updatePreviewPaginationInfo();
            }
        });
    }

    // 加载预览页面产品表格
    loadPreviewProductTable() {
        const tbody = document.getElementById('preview-products-selection-tbody');
        if (!tbody) return;

        tbody.innerHTML = '';

        const startIndex = (this.currentPreviewPage - 1) * this.previewPageSize;
        const endIndex = startIndex + this.previewPageSize;
        const pageProducts = this.filteredPreviewProducts.slice(startIndex, endIndex);

        pageProducts.forEach(product => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${product.vendorSku}</td>
                <td>${product.asin}</td>
                <td>${product.name}</td>
                <td>${product.vendorCode}</td>
            `;

            row.addEventListener('click', () => {
                // 移除其他行的选中状态
                tbody.querySelectorAll('tr').forEach(r => r.classList.remove('selected'));
                // 添加当前行的选中状态
                row.classList.add('selected');
                // 更新右侧面板内容
                this.selectPreviewProduct(product);
            });

            tbody.appendChild(row);
        });
    }

    // 更新预览页面分页信息
    updatePreviewPaginationInfo() {
        const totalPages = Math.ceil(this.filteredPreviewProducts.length / this.previewPageSize);
        const pageInfo = document.getElementById('preview-page-info');
        if (pageInfo) {
            pageInfo.textContent = `Page ${this.currentPreviewPage} of ${totalPages}`;
        }

        // 更新分页按钮状态
        const prevBtn = document.getElementById('preview-prev-page-btn');
        const nextBtn = document.getElementById('preview-next-page-btn');

        if (prevBtn) prevBtn.disabled = this.currentPreviewPage <= 1;
        if (nextBtn) nextBtn.disabled = this.currentPreviewPage >= totalPages;
    }

    // 选择预览页面的产品
    selectPreviewProduct(product) {
        this.selectedPreviewProduct = product;

        // 更新ASIN显示
        const asinDisplay = document.getElementById('preview-asin-display');
        const selectedAsin = document.getElementById('preview-selected-asin');
        if (asinDisplay && selectedAsin) {
            selectedAsin.textContent = product.asin;
            asinDisplay.style.display = 'block';
        }

        // 显示媒体内容Tab
        const mediaTabs = document.getElementById('preview-media-tabs');
        if (mediaTabs) {
            mediaTabs.style.display = 'block';
        }

        // 隐藏no-selection状态
        const noSelection = document.querySelector('#preview-product-details-container .no-selection');
        if (noSelection) {
            noSelection.style.display = 'none';
        }

        // 根据当前工单获取该产品的媒体状态
        if (this.currentPreviewWorkOrder) {
            // 检查当前工单是否关联这个产品
            if (this.currentPreviewWorkOrder.selectedProductId === product.id) {
                // 如果是工单关联的产品，显示工单中的媒体状态
                this.updateImagePreviewStatus(this.currentPreviewWorkOrder.hasImages);
                this.updateVideoPreviewStatus(this.currentPreviewWorkOrder.hasVideo);
            } else {
                // 如果不是工单关联的产品，显示默认的"未上传"状态
                this.updateImagePreviewStatus({ FRNT: false, SIDE: false, BACK: false });
                this.updateVideoPreviewStatus(false);
            }
        }
    }

    // 设置搜索功能
    setupSearch() {
        // 产品搜索
        const searchBtn = document.getElementById('search-btn');
        const resetBtn = document.getElementById('reset-search-btn');
        const searchField = document.getElementById('search-field');
        const searchValue = document.getElementById('search-value');

        searchBtn?.addEventListener('click', () => {
            this.searchProducts();
        });

        resetBtn?.addEventListener('click', () => {
            searchField.value = '';
            searchValue.value = '';
            this.resetProductSearch();
        });

        searchValue?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.searchProducts();
            }
        });

        // 通知搜索
        const notificationSearchBtn = document.getElementById('notification-search-btn');
        const notificationResetBtn = document.getElementById('notification-reset-search-btn');
        const notificationSearchField = document.getElementById('notification-search-field');
        const notificationSearchValue = document.getElementById('notification-search-value');

        notificationSearchBtn?.addEventListener('click', () => {
            this.searchNotifications();
        });

        notificationResetBtn?.addEventListener('click', () => {
            notificationSearchField.value = '';
            notificationSearchValue.value = '';
            this.resetNotificationSearch();
        });

        notificationSearchValue?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.searchNotifications();
            }
        });

        // Work Order 搜索和筛选
        const workOrderSearchBtn = document.getElementById('work-order-search-btn');
        const workOrderResetBtn = document.getElementById('work-order-reset-btn');
        const workOrderStatusFilter = document.getElementById('work-order-status-filter');
        const workOrderSearchTitle = document.getElementById('work-order-search-title');

        workOrderSearchBtn?.addEventListener('click', () => {
            this.searchWorkOrders();
        });

        workOrderResetBtn?.addEventListener('click', () => {
            workOrderStatusFilter.value = '';
            workOrderSearchTitle.value = '';
            this.resetWorkOrderSearch();
        });

        workOrderSearchTitle?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.searchWorkOrders();
            }
        });

        workOrderStatusFilter?.addEventListener('change', () => {
            this.searchWorkOrders();
        });
    }

    // 搜索产品
    searchProducts() {
        const field = document.getElementById('search-field').value;
        const value = document.getElementById('search-value').value.toLowerCase().trim();

        if (!field || !value) {
            this.showMessage('请选择搜索字段并输入搜索值', 'warning');
            return;
        }

        this.filteredProducts = mockData.products.filter(product => {
            const fieldValue = product[field]?.toLowerCase() || '';
            return fieldValue.includes(value);
        });

        this.loadProductTable();
        this.showMessage(`找到 ${this.filteredProducts.length} 个匹配结果`, 'success');
    }

    // 重置产品搜索
    resetProductSearch() {
        this.filteredProducts = [...mockData.products];
        this.loadProductTable();
        this.showMessage('搜索已重置', 'info');
    }

    // 搜索通知
    searchNotifications() {
        const field = document.getElementById('notification-search-field').value;
        const value = document.getElementById('notification-search-value').value.toLowerCase().trim();

        if (!field || !value) {
            this.showMessage('请选择搜索字段并输入搜索值', 'warning');
            return;
        }

        this.filteredNotifications = mockData.notifications.filter(notification => {
            const fieldValue = notification[field]?.toLowerCase() || '';
            return fieldValue.includes(value);
        });

        this.loadNotificationTable();
        this.showMessage(`找到 ${this.filteredNotifications.length} 个匹配结果`, 'success');
    }

    // 重置通知搜索
    resetNotificationSearch() {
        this.filteredNotifications = [...mockData.notifications];
        this.loadNotificationTable();
        this.showMessage('搜索已重置', 'info');
    }

    // 搜索Work Orders
    searchWorkOrders() {
        const status = document.getElementById('work-order-status-filter').value;
        const title = document.getElementById('work-order-search-title').value.toLowerCase().trim();

        this.filteredWorkOrders = mockData.workOrders.filter(workOrder => {
            const matchesStatus = !status || workOrder.status === status;
            const matchesTitle = !title || workOrder.title.toLowerCase().includes(title);
            return matchesStatus && matchesTitle;
        });

        this.loadWorkOrderTable();
        this.showMessage(`找到 ${this.filteredWorkOrders.length} 个匹配结果`, 'success');
    }

    // 重置Work Order搜索
    resetWorkOrderSearch() {
        this.filteredWorkOrders = [...mockData.workOrders];
        this.loadWorkOrderTable();
        this.showMessage('搜索已重置', 'info');
    }

    // 加载产品表格
    loadProductTable() {
        const tbody = document.getElementById('products-tbody');
        if (!tbody) return;

        tbody.innerHTML = '';

        this.filteredProducts.forEach(product => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${product.vendorSku}</td>
                <td>${product.asin}</td>
                <td>${product.name}</td>
                <td>${product.vendorCode}</td>
                <td>${product.productType}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-sm btn-primary" onclick="app.showListingDetail(${product.id})">
                            <i class="fas fa-eye"></i>
                            Listing
                        </button>
                        <button class="btn btn-sm btn-danger" onclick="app.deleteProduct(${product.id})">
                            <i class="fas fa-trash"></i>
                            Delete
                        </button>
                    </div>
                </td>
            `;
            tbody.appendChild(row);
        });
    }

    // 加载通知表格
    loadNotificationTable() {
        const tbody = document.getElementById('notifications-tbody');
        if (!tbody) return;

        tbody.innerHTML = '';

        this.filteredNotifications.forEach(notification => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${notification.sku}</td>
                <td>${notification.sellerId}</td>
                <td>${notification.name}</td>
                <td>${notification.notificationType}</td>
                <td>${notification.eventTime}</td>
                <td>
                    <button class="btn btn-sm btn-outline" onclick="app.showPayload('${notification.id}')">
                        <i class="fas fa-code"></i>
                        查看
                    </button>
                </td>
            `;
            tbody.appendChild(row);
        });
    }

    // 加载Work Order表格
    loadWorkOrderTable() {
        const tbody = document.getElementById('work-orders-tbody');
        if (!tbody) return;

        tbody.innerHTML = '';

        this.filteredWorkOrders.forEach(workOrder => {
            const row = document.createElement('tr');

            // 根据状态生成不同的操作按钮
            const operationButtons = this.generateWorkOrderOperationButtons(workOrder);

            // 状态标签样式
            const statusClass = `status-${workOrder.status.toLowerCase()}`;

            // 是否显示取消理由
            const cancelReasonHtml = workOrder.status === 'Cancelled' && workOrder.cancelReason ?
                `<div class="cancel-reason">Reason: ${workOrder.cancelReason}</div>` : '';

            row.innerHTML = `
                <td>${workOrder.title}</td>
                <td>
                    <span class="status-badge ${statusClass}">${workOrder.status}</span>
                    ${cancelReasonHtml}
                </td>
                <td>${workOrder.createdAt}</td>
                <td>${workOrder.createdBy}</td>
                <td>${workOrder.closedBy || '-'}</td>
                <td>${workOrder.updatedAt}</td>
                <td>
                    <div class="action-buttons">
                        ${operationButtons}
                    </div>
                </td>
            `;
            tbody.appendChild(row);
        });
    }

    // 生成Work Order操作按钮
    generateWorkOrderOperationButtons(workOrder) {
        const buttons = [];

        // 所有状态都可以预览
        buttons.push(`<button class="btn btn-sm btn-outline" onclick="app.previewWorkOrder(${workOrder.id})">
            <i class="fas fa-eye"></i> Preview
        </button>`);

        switch (workOrder.status) {
            case 'Draft':
                buttons.push(`<button class="btn btn-sm btn-success" onclick="app.submitWorkOrder(${workOrder.id})">
                    <i class="fas fa-paper-plane"></i> Submit
                </button>`);
                buttons.push(`<button class="btn btn-sm btn-danger" onclick="app.deleteWorkOrder(${workOrder.id})">
                    <i class="fas fa-trash"></i> Delete
                </button>`);
                break;

            case 'Pending':
                buttons.push(`<button class="btn btn-sm btn-success" onclick="app.completeWorkOrder(${workOrder.id})">
                    <i class="fas fa-check"></i> Complete
                </button>`);
                buttons.push(`<button class="btn btn-sm btn-warning" onclick="app.showCancelWorkOrderModal(${workOrder.id})">
                    <i class="fas fa-times"></i> Cancel
                </button>`);
                break;

            case 'Closed':
            case 'Cancelled':
                // 已完成或已取消的工单只显示预览按钮
                break;
        }

        return buttons.join(' ');
    }

    // 设置模态框
    setupModals() {
        // Listing详情模态框
        const listingModal = document.getElementById('listing-detail-modal');
        const listingCloseBtn = document.getElementById('listing-detail-close');
        const retrieveBtn = document.getElementById('retrieve-listing-btn');

        listingCloseBtn?.addEventListener('click', () => {
            this.hideModal('listing-detail-modal');
        });

        retrieveBtn?.addEventListener('click', () => {
            this.retrieveListing();
        });

        // 创建产品模态框
        const createModal = document.getElementById('create-product-modal');
        const createCloseBtn = document.getElementById('create-product-close');
        const cancelCreateBtn = document.getElementById('cancel-create-btn');
        const createForm = document.getElementById('create-product-form');

        createCloseBtn?.addEventListener('click', () => {
            this.hideModal('create-product-modal');
        });

        cancelCreateBtn?.addEventListener('click', () => {
            this.hideModal('create-product-modal');
        });

        createForm?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.createProduct();
        });

        // 取消工单模态框
        const cancelModal = document.getElementById('cancel-work-order-modal');
        const cancelModalClose = document.getElementById('cancel-modal-close');
        const cancelModalCancel = document.getElementById('cancel-modal-cancel');
        const confirmCancelBtn = document.getElementById('confirm-cancel-btn');

        cancelModalClose?.addEventListener('click', () => {
            this.hideModal('cancel-work-order-modal');
        });

        cancelModalCancel?.addEventListener('click', () => {
            this.hideModal('cancel-work-order-modal');
        });

        confirmCancelBtn?.addEventListener('click', () => {
            this.confirmCancelWorkOrder();
        });

        // 点击模态框外部关闭
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.hideModal(e.target.id);
            }
        });
    }

    // 设置产品操作
    setupProductActions() {
        const createBtn = document.getElementById('create-product-btn');
        createBtn?.addEventListener('click', () => {
            this.showModal('create-product-modal');
        });
    }

    // 设置Work Order操作
    setupWorkOrderActions() {
        const createWorkOrderBtn = document.getElementById('create-work-order-btn');
        createWorkOrderBtn?.addEventListener('click', () => {
            this.showPage('create-work-order');
        });

        // 创建Work Order页面的按钮
        const cancelWorkOrderBtn = document.getElementById('cancel-work-order-btn');
        const saveWorkOrderBtn = document.getElementById('save-work-order-btn');
        const submitWorkOrderBtn = document.getElementById('submit-work-order-btn');

        cancelWorkOrderBtn?.addEventListener('click', () => {
            this.showPage('work-order');
        });

        saveWorkOrderBtn?.addEventListener('click', () => {
            this.saveWorkOrderAsDraft();
        });

        submitWorkOrderBtn?.addEventListener('click', () => {
            this.submitNewWorkOrder();
        });

        // 设置Tab切换
        this.setupTabs();

        // 设置产品选择分页
        this.setupProductPagination();

        // 设置产品选择搜索
        this.setupProductSelection();

        // 设置预览页面
        this.setupPreviewPage();
    }

    // 显示模态框
    showModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    // 隐藏模态框
    hideModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    // 显示Listing详情
    showListingDetail(productId) {
        const product = mockData.products.find(p => p.id === productId);
        if (!product) return;

        const detailsContainer = document.getElementById('listing-details');
        detailsContainer.innerHTML = `
            <div class="detail-card">
                <div class="detail-row">
                    <span class="detail-label">VENDOR SKU:</span>
                    <span class="detail-value">${product.vendorSku}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">ASIN:</span>
                    <span class="detail-value">${product.asin}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">NAME:</span>
                    <span class="detail-value">${product.name}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">VENDOR CODE:</span>
                    <span class="detail-value">${product.vendorCode}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Product Type:</span>
                    <span class="detail-value">${product.productType}</span>
                </div>
            </div>
        `;

        // 隐藏Listing表单
        document.getElementById('listing-form').style.display = 'none';

        this.showModal('listing-detail-modal');
    }

    // 检索Listing信息
    retrieveListing() {
        const retrieveBtn = document.getElementById('retrieve-listing-btn');
        const originalText = retrieveBtn.innerHTML;

        // 显示加载状态
        retrieveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 检索中...';
        retrieveBtn.disabled = true;

        // 模拟API调用
        setTimeout(() => {
            // 显示模拟的Amazon Vendor Central Listing信息
            const listingForm = document.getElementById('listing-form');
            listingForm.innerHTML = `
                <div class="form-group">
                    <label>Product Title</label>
                    <input type="text" class="form-control" value="Wireless Bluetooth Headphones with Noise Cancellation" readonly>
                </div>
                <div class="form-group">
                    <label>Brand</label>
                    <input type="text" class="form-control" value="TechSound Pro" readonly>
                </div>
                <div class="form-group">
                    <label>Category</label>
                    <input type="text" class="form-control" value="Electronics > Audio > Headphones" readonly>
                </div>
                <div class="form-group">
                    <label>Price</label>
                    <input type="text" class="form-control" value="$89.99" readonly>
                </div>
                <div class="form-group">
                    <label>Availability</label>
                    <input type="text" class="form-control" value="In Stock - 247 units" readonly>
                </div>
                <div class="form-group">
                    <label>Last Updated</label>
                    <input type="text" class="form-control" value="2024-12-19 10:30:00 UTC" readonly>
                </div>
            `;
            listingForm.style.display = 'block';

            // 恢复按钮状态
            retrieveBtn.innerHTML = originalText;
            retrieveBtn.disabled = false;

            this.showMessage('Listing信息检索成功！', 'success');
        }, 2000);
    }

    // 创建产品
    createProduct() {
        const form = document.getElementById('create-product-form');
        const formData = new FormData(form);
        const newProduct = {
            id: mockData.products.length + 1,
            vendorSku: formData.get('vendorSku'),
            asin: formData.get('asin'),
            name: formData.get('name'),
            vendorCode: formData.get('vendorCode'),
            productType: formData.get('productType')
        };

        // 验证表单
        if (!newProduct.vendorSku || !newProduct.asin || !newProduct.name ||
            !newProduct.vendorCode || !newProduct.productType) {
            this.showMessage('请填写所有必填字段', 'error');
            return;
        }

        // 添加到数据中
        mockData.products.push(newProduct);
        this.filteredProducts = [...mockData.products];

        // 重新加载表格
        this.loadProductTable();

        // 关闭模态框并重置表单
        this.hideModal('create-product-modal');
        form.reset();

        this.showMessage('产品创建成功！', 'success');
    }

    // 删除产品
    deleteProduct(productId) {
        if (!confirm('确定要删除这个产品吗？')) {
            return;
        }

        const index = mockData.products.findIndex(p => p.id === productId);
        if (index > -1) {
            mockData.products.splice(index, 1);
            this.filteredProducts = mockData.products.filter(product => {
                // 重新应用当前的搜索过滤器
                const field = document.getElementById('search-field').value;
                const value = document.getElementById('search-value').value.toLowerCase().trim();

                if (!field || !value) return true;

                const fieldValue = product[field]?.toLowerCase() || '';
                return fieldValue.includes(value);
            });

            this.loadProductTable();
            this.showMessage('产品删除成功！', 'success');
        }
    }

    // 显示Payload
    showPayload(notificationId) {
        const notification = mockData.notifications.find(n => n.id == notificationId);
        if (!notification) return;

        try {
            const payload = JSON.parse(notification.payload);
            const formattedPayload = JSON.stringify(payload, null, 2);

            alert(`Payload for ${notification.name}:\n\n${formattedPayload}`);
        } catch (e) {
            alert(`Raw Payload:\n\n${notification.payload}`);
        }
    }

    // 显示消息
    showMessage(text, type = 'info') {
        // 移除现有消息
        const existingMessage = document.querySelector('.toast-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        const message = document.createElement('div');
        message.className = `toast-message toast-${type}`;
        message.innerHTML = `
            <i class="fas fa-${this.getMessageIcon(type)}"></i>
            <span>${text}</span>
        `;

        const colors = {
            success: '#10b981',
            error: '#ef4444',
            warning: '#f59e0b',
            info: '#3b82f6'
        };

        message.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${colors[type]};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 0.5rem;
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
            z-index: 9999;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            animation: slideInRight 0.3s ease-out;
            max-width: 400px;
            font-size: 0.875rem;
        `;

        document.body.appendChild(message);

        setTimeout(() => {
            message.style.animation = 'slideOutRight 0.3s ease-in forwards';
            setTimeout(() => message.remove(), 300);
        }, 3000);
    }

    // 获取消息图标
    getMessageIcon(type) {
        const icons = {
            success: 'check-circle',
            error: 'exclamation-circle',
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };
        return icons[type] || 'info-circle';
    }

    // ===== Work Order 操作方法 =====

    // 提交工单（Draft -> Pending）
    submitWorkOrder(workOrderId) {
        const workOrder = mockData.workOrders.find(wo => wo.id === workOrderId);
        if (!workOrder) return;

        workOrder.status = 'Pending';
        workOrder.updatedAt = new Date().toISOString().replace('T', ' ').substring(0, 19);

        this.searchWorkOrders();
        this.showMessage(`工单 "${workOrder.title}" 已提交`, 'success');
    }

    // 完成工单（Pending -> Closed）
    completeWorkOrder(workOrderId) {
        if (!confirm('确定要完成这个工单吗？')) return;

        const workOrder = mockData.workOrders.find(wo => wo.id === workOrderId);
        if (!workOrder) return;

        workOrder.status = 'Closed';
        workOrder.closedBy = 'Current User'; // 在实际应用中应该是当前登录用户
        workOrder.updatedAt = new Date().toISOString().replace('T', ' ').substring(0, 19);

        this.searchWorkOrders();
        this.showMessage(`工单 "${workOrder.title}" 已完成`, 'success');
    }

    // 删除工单（只能删除Draft状态的）
    deleteWorkOrder(workOrderId) {
        if (!confirm('确定要删除这个工单吗？此操作不可撤销。')) return;

        const index = mockData.workOrders.findIndex(wo => wo.id === workOrderId);
        if (index > -1) {
            const workOrder = mockData.workOrders[index];
            mockData.workOrders.splice(index, 1);
            this.filteredWorkOrders = this.filteredWorkOrders.filter(wo => wo.id !== workOrderId);
            this.loadWorkOrderTable();
            this.showMessage(`工单 "${workOrder.title}" 已删除`, 'success');
        }
    }

    // 显示取消工单模态框
    showCancelWorkOrderModal(workOrderId) {
        this.selectedCancelWorkOrderId = workOrderId;
        document.getElementById('cancel-reason').value = '';
        this.showModal('cancel-work-order-modal');
    }

    // 确认取消工单
    confirmCancelWorkOrder() {
        const reason = document.getElementById('cancel-reason').value.trim();
        if (!reason) {
            this.showMessage('请输入取消理由', 'warning');
            return;
        }

        const workOrder = mockData.workOrders.find(wo => wo.id === this.selectedCancelWorkOrderId);
        if (!workOrder) return;

        workOrder.status = 'Cancelled';
        workOrder.cancelReason = reason;
        workOrder.updatedAt = new Date().toISOString().replace('T', ' ').substring(0, 19);

        this.hideModal('cancel-work-order-modal');
        this.searchWorkOrders();
        this.showMessage(`工单 "${workOrder.title}" 已取消`, 'info');
        this.selectedCancelWorkOrderId = null;
    }

    // 保存工单为草稿
    saveWorkOrderAsDraft() {
        const title = document.getElementById('work-order-title').value.trim();
        if (!title) {
            this.showMessage('请输入工单标题', 'warning');
            return;
        }

        const newWorkOrder = {
            id: mockData.workOrders.length + 1,
            title: title,
            status: 'Draft',
            createdAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
            createdBy: 'Current User',
            closedBy: null,
            updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
            cancelReason: null
        };

        mockData.workOrders.push(newWorkOrder);
        this.filteredWorkOrders = [...mockData.workOrders];
        this.showMessage('工单已保存为草稿', 'success');
        this.showPage('work-order');
    }

    // 提交新工单
    submitNewWorkOrder() {
        const title = document.getElementById('work-order-title').value.trim();
        if (!title) {
            this.showMessage('请输入工单标题', 'warning');
            return;
        }

        const newWorkOrder = {
            id: mockData.workOrders.length + 1,
            title: title,
            status: 'Pending',
            createdAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
            createdBy: 'Current User',
            closedBy: null,
            updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
            cancelReason: null
        };

        mockData.workOrders.push(newWorkOrder);
        this.filteredWorkOrders = [...mockData.workOrders];
        this.showMessage('工单已提交', 'success');
        this.showPage('work-order');
    }

    // 设置Tab切换
    setupTabs() {
        const tabButtons = document.querySelectorAll('.tab-btn');
        const tabContents = document.querySelectorAll('.tab-content');

        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const targetTab = button.getAttribute('data-tab');

                // 移除所有活动状态
                tabButtons.forEach(btn => btn.classList.remove('active'));
                tabContents.forEach(content => content.classList.remove('active'));

                // 激活选中的tab
                button.classList.add('active');
                document.getElementById(`${targetTab}-tab`).classList.add('active');
            });
        });

        // 设置图片上传功能
        this.setupImageUpload();
        this.setupVideoUpload();
    }

    // 设置图片上传功能
    setupImageUpload() {
        const imageBoxes = document.querySelectorAll('.image-upload-box');
        imageBoxes.forEach(box => {
            const placeholder = box.querySelector('.upload-placeholder');
            const fileInput = box.querySelector('input[type="file"]');

            placeholder.addEventListener('click', () => {
                fileInput.click();
            });

            fileInput.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = (e) => {
                        placeholder.innerHTML = `<img src="${e.target.result}" alt="Uploaded" style="width: 100%; height: 100%; object-fit: cover; border-radius: 8px;">`;
                    };
                    reader.readAsDataURL(file);
                }
            });
        });
    }

    // 设置视频上传功能
    setupVideoUpload() {
        const uploadBtn = document.querySelector('.upload-btn');
        const fileInput = document.querySelector('.upload-dropzone input[type="file"]');
        const dropzone = document.querySelector('.upload-dropzone');
        const thumbnailInput = document.querySelector('.thumbnail-upload input[type="file"]');
        const thumbnailPlaceholder = document.querySelector('.thumbnail-placeholder');

        // 上传按钮点击
        uploadBtn?.addEventListener('click', () => {
            fileInput?.click();
        });

        // 拖拽区域点击
        dropzone?.addEventListener('click', (e) => {
            if (e.target !== uploadBtn) {
                fileInput?.click();
            }
        });

        // 文件选择处理
        fileInput?.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                this.handleVideoUpload(file);
            }
        });

        // 缩略图上传
        thumbnailPlaceholder?.addEventListener('click', () => {
            thumbnailInput?.click();
        });

        thumbnailInput?.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                this.handleThumbnailUpload(file);
            }
        });

        // 删除视频功能
        const deleteVideoBtn = document.querySelector('.video-actions .btn-icon:last-child');
        deleteVideoBtn?.addEventListener('click', () => {
            this.deleteUploadedVideo();
        });

        // 拖拽功能
        dropzone?.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropzone.style.borderColor = 'var(--primary-color)';
            dropzone.style.background = '#f0f4ff';
        });

        dropzone?.addEventListener('dragleave', (e) => {
            e.preventDefault();
            dropzone.style.borderColor = 'var(--border-color)';
            dropzone.style.background = 'var(--bg-secondary)';
        });

        dropzone?.addEventListener('drop', (e) => {
            e.preventDefault();
            dropzone.style.borderColor = 'var(--border-color)';
            dropzone.style.background = 'var(--bg-secondary)';

            const files = e.dataTransfer.files;
            if (files.length > 0) {
                this.handleVideoUpload(files[0]);
            }
        });
    }

    // 处理视频上传
    handleVideoUpload(file) {
        // 验证文件类型
        const allowedTypes = ['video/mp4', 'video/avi', 'video/mov', 'video/quicktime'];
        if (!allowedTypes.includes(file.type)) {
            this.showMessage('不支持的文件格式。请上传 MP4、AVI 或 MOV 文件。', 'error');
            return;
        }

        // 验证文件大小 (500MB)
        const maxSize = 500 * 1024 * 1024;
        if (file.size > maxSize) {
            this.showMessage('文件大小超过500MB限制。', 'error');
            return;
        }

        // 显示上传预览
        const uploadedPreview = document.getElementById('uploaded-video-preview');
        const uploadArea = document.querySelector('.video-upload-area');

        if (uploadedPreview && uploadArea) {
            // 更新视频标题
            const videoTitleSpan = uploadedPreview.querySelector('.video-title');
            if (videoTitleSpan) {
                videoTitleSpan.textContent = file.name.replace(/\.[^/.]+$/, "");
            }

            // 显示预览，隐藏上传区域
            uploadedPreview.style.display = 'block';
            uploadArea.style.display = 'none';
        }

        this.showMessage('视频上传成功！', 'success');
    }

    // 处理缩略图上传
    handleThumbnailUpload(file) {
        // 验证文件类型
        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
        if (!allowedTypes.includes(file.type)) {
            this.showMessage('不支持的图片格式。请上传 JPG 或 PNG 文件。', 'error');
            return;
        }

        // 创建预览
        const reader = new FileReader();
        reader.onload = (e) => {
            const thumbnailPlaceholder = document.querySelector('.thumbnail-placeholder');
            if (thumbnailPlaceholder) {
                thumbnailPlaceholder.innerHTML = `
                    <img src="${e.target.result}" alt="Thumbnail" style="width: 100%; height: 100%; object-fit: cover; border-radius: 4px;">
                `;
            }
        };
        reader.readAsDataURL(file);

        this.showMessage('缩略图上传成功！', 'success');
    }

    // 删除已上传的视频
    deleteUploadedVideo() {
        if (!confirm('确定要删除此视频吗？')) {
            return;
        }

        const uploadedPreview = document.getElementById('uploaded-video-preview');
        const uploadArea = document.querySelector('.video-upload-area');

        if (uploadedPreview && uploadArea) {
            // 隐藏预览，显示上传区域
            uploadedPreview.style.display = 'none';
            uploadArea.style.display = 'block';
        }

        // 重置表单字段
        this.resetVideoForm();

        this.showMessage('视频已删除', 'info');
    }

    // 重置视频表单
    resetVideoForm() {
        // 重置视频标题
        const videoTitle = document.getElementById('video-title');
        if (videoTitle) videoTitle.value = '';

        // 重置视频类型（选择第一个选项）
        const videoTypeRadios = document.querySelectorAll('input[name="video-type"]');
        if (videoTypeRadios.length > 0) {
            videoTypeRadios[0].checked = true;
        }

        // 重置品牌关联
        const brandAssociation = document.getElementById('brand-association');
        if (brandAssociation) brandAssociation.value = '';

        // 重置语言
        const videoLanguage = document.getElementById('video-language');
        if (videoLanguage) videoLanguage.value = '';

        // 重置缩略图
        const thumbnailPlaceholder = document.querySelector('.thumbnail-placeholder');
        if (thumbnailPlaceholder) {
            thumbnailPlaceholder.innerHTML = `
                <i class="fas fa-camera"></i>
                <p>Upload thumbnail</p>
            `;
        }

        // 重置文件输入
        const videoFileInput = document.querySelector('.upload-dropzone input[type="file"]');
        const thumbnailFileInput = document.querySelector('.thumbnail-upload input[type="file"]');
        if (videoFileInput) videoFileInput.value = '';
        if (thumbnailFileInput) thumbnailFileInput.value = '';
    }

    // 设置产品选择分页
    setupProductPagination() {
        const prevBtn = document.getElementById('prev-page-btn');
        const nextBtn = document.getElementById('next-page-btn');

        prevBtn?.addEventListener('click', () => {
            if (this.currentPage_products > 1) {
                this.currentPage_products--;
                this.loadProductSelectionTable();
                this.updatePaginationInfo();
            }
        });

        nextBtn?.addEventListener('click', () => {
            const totalPages = Math.ceil(this.filteredProductSelection.length / this.pageSize);
            if (this.currentPage_products < totalPages) {
                this.currentPage_products++;
                this.loadProductSelectionTable();
                this.updatePaginationInfo();
            }
        });
    }

    // 设置产品选择搜索和筛选
    setupProductSelection() {
        const asinSkuSearch = document.getElementById('product-asin-sku-search');
        const vendorFilter = document.getElementById('vendor-code-filter');

        const searchProducts = () => {
            const searchTerm = asinSkuSearch.value.toLowerCase().trim();
            const vendorCode = vendorFilter.value;

            this.filteredProductSelection = mockData.products.filter(product => {
                const matchesAsinSku = !searchTerm ||
                    product.asin.toLowerCase().includes(searchTerm) ||
                    product.vendorSku.toLowerCase().includes(searchTerm);
                const matchesVendor = !vendorCode || product.vendorCode === vendorCode;
                return matchesAsinSku && matchesVendor;
            });

            this.currentPage_products = 1;
            this.loadProductSelectionTable();
            this.updatePaginationInfo();
        };

        asinSkuSearch?.addEventListener('input', searchProducts);
        vendorFilter?.addEventListener('change', searchProducts);

        // 初始加载
        this.loadProductSelectionTable();
        this.updatePaginationInfo();
    }

    // 加载产品选择表格
    loadProductSelectionTable() {
        const tbody = document.getElementById('products-selection-tbody');
        if (!tbody) return;

        tbody.innerHTML = '';

        const startIndex = (this.currentPage_products - 1) * this.pageSize;
        const endIndex = startIndex + this.pageSize;
        const pageProducts = this.filteredProductSelection.slice(startIndex, endIndex);

        pageProducts.forEach(product => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${product.vendorSku}</td>
                <td>${product.asin}</td>
                <td>${product.name}</td>
                <td>${product.vendorCode}</td>
            `;

            row.addEventListener('click', () => {
                // 移除其他行的选中状态
                tbody.querySelectorAll('tr').forEach(r => r.classList.remove('selected'));
                // 添加当前行的选中状态
                row.classList.add('selected');
                // 更新选中的产品
                this.selectProduct(product);
            });

            tbody.appendChild(row);
        });
    }

    // 选择产品
    selectProduct(product) {
        this.selectedProduct = product;
        this.showProductDetails(product);
        document.getElementById('media-tabs').style.display = 'block';

        // 显示ASIN信息
        const asinDisplay = document.getElementById('asin-display');
        const selectedAsin = document.getElementById('selected-asin');
        if (asinDisplay && selectedAsin) {
            selectedAsin.textContent = product.asin;
            asinDisplay.style.display = 'block';
        }
    }

    // 显示产品详情 - 隐藏no-selection状态
    showProductDetails(product) {
        const noSelection = document.querySelector('.no-selection');
        if (noSelection) {
            noSelection.style.display = 'none';
        }
    }

    // 更新分页信息
    updatePaginationInfo() {
        const totalPages = Math.ceil(this.filteredProductSelection.length / this.pageSize);
        const pageInfo = document.getElementById('page-info');
        if (pageInfo) {
            pageInfo.textContent = `Page ${this.currentPage_products} of ${totalPages}`;
        }

        // 更新分页按钮状态
        const prevBtn = document.getElementById('prev-page-btn');
        const nextBtn = document.getElementById('next-page-btn');

        if (prevBtn) prevBtn.disabled = this.currentPage_products <= 1;
        if (nextBtn) nextBtn.disabled = this.currentPage_products >= totalPages;
    }
}

// 实用工具类
class Utils {
    static debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    static throttle(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    static formatDate(date, locale = 'zh-CN') {
        return new Intl.DateTimeFormat(locale, {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        }).format(new Date(date));
    }

    static generateId() {
        return Math.random().toString(36).substr(2, 9);
    }
}

// 添加动画样式
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }

    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }

    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }

    .toast-message {
        animation: slideInRight 0.3s ease-out;
    }

    .page {
        opacity: 0;
        transition: opacity 0.3s ease-out;
        position: relative;
        min-height: auto;
    }

    .page.active {
        opacity: 1;
        position: relative;
        min-height: auto;
    }

    /* 确保所有页面样式一致 */
    .page {
        margin: 0 !important;
        padding: 0 !important;
    }

    .page .page-header {
        margin-top: 0 !important;
        padding-top: 0 !important;
    }
`;
document.head.appendChild(style);

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
    window.app = new AdminApp();
    console.log('🎉 后台管理系统启动完成');
});