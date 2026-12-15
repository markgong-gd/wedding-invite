import styled from '@emotion/styled';

/**
 * 静态地图。
 *
 * 为什么不用 iframe 嵌入在线地图：
 *  - 高德 / 腾讯 / 百度 都要申请 API key 并配域名白名单；
 *  - OpenStreetMap 的 embed 页面现在要求 WebGL，微信内置浏览器经常打不出来；
 *  - 韩文原版用的 Kakao 地图在国内根本不可用。
 *
 * 所以直接把地图瓦片拼成一张图（public/map.png），还顺带省掉一次外部请求。
 * 换地点时重新生成 public/map.png 即可，生成脚本见项目根目录 tools/make-map.py。
 * 「高德地图 / 百度地图」按钮仍然会唤起对应 App 导航。
 */
const StaticMap = () => {
  return (
    <MapImage
      src="map.png"
      alt="婚礼地点地图"
      loading="lazy"
    />
  );
};

export default StaticMap;

const MapImage = styled.img`
  width: 100%;
  height: 168px;
  object-fit: cover;
  object-position: center;
  border: 1px solid #e6ece1;
  border-radius: 12px;
  margin: 10px 0;
`;
