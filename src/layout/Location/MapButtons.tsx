import styled from '@emotion/styled';
import data from 'data.json';
import Button from '@/components/Button.tsx';

const MapButtons = () => {
  const { amap, baiduMap } = data.mapInfo;

  return (
    <MapButtonWrapper>
      <Button onClick={() => window.open(amap)}>高德地图</Button>
      <Button onClick={() => window.open(baiduMap)}>百度地图</Button>
    </MapButtonWrapper>
  );
};

export default MapButtons;

const MapButtonWrapper = styled.div`
  margin: 8px;
  display: flex;
  gap: 8px;
  justify-content: center;
`;
