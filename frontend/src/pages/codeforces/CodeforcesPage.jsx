import { useContext } from 'react';
import Layout from '../../Components/Layout';
import PlatformEmptyState from '../../Components/PlatformEmptyState';
import { getPlatformStatus } from '../../utils/platform.js';
import ProfileHeader from './ProfileHeader';
import RatingTimeline from './RatingTimeline';
import RecentContests from './RecentContests';
import { DevContext } from '../../context/DevContext';

export default function CodeforcesPage() {
  const { codeforcesdata, handle, loading } = useContext(DevContext);
  const status = getPlatformStatus(handle?.codeforcesHandle, codeforcesdata);
  const isConnected = status === 'connected';

  const ratingData =
    isConnected && Array.isArray(codeforcesdata?.ratingData)
      ? codeforcesdata.ratingData
      : [];

  return (
    <Layout title="Codeforces">
      {/* Ambient glow */}
      <div
        className="fixed top-10 right-10 w-[35vw] h-[35vw] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(128,131,255,0.07) 0%, transparent 70%)',
          borderRadius: '50%',
          zIndex: 0,
        }}
      />

      <div className="relative z-10">
        {!loading && !isConnected && (
          <PlatformEmptyState
            platform="Codeforces"
            materialIcon="trending_up"
            accentColor="#ffb4ab"
            error={status === 'error' ? codeforcesdata?.error : undefined}
            description="Add your Codeforces handle in Profile Settings to populate your rating timeline, rank, and recent contests."
            className="mb-6"
          />
        )}

        <ProfileHeader
          connected={isConnected}
          codeforcesdata={isConnected ? codeforcesdata : null}
        />
        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:gap-6">
          <RatingTimeline ratingData={ratingData} />
          <RecentContests ratingData={ratingData} />
        </div>
      </div>
    </Layout>
  );
}
