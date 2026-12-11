
import PostJobHeader from "./PostJobHeader";
import PostJobInfo from "./PostJobInfo";
import PostJobTip from "./PostJobTip";
import PostJobBasicInfo from "./PostJobBasicInfo";
import PostJobContract from "./PostJobContract";
import PostJobSkills from "./PostJobSkills";
import PostJobDescription from "./PostJobDescription";
import FooterJob from "./FooterJob";
function PostJob() {
  return (
    <div className="min-h-screen bg-[#070717] text-white">

      <PostJobHeader />
      <PostJobInfo />
<PostJobTip />
<PostJobBasicInfo />
<PostJobContract />
<PostJobSkills />
<PostJobDescription />
<FooterJob/>
    </div>
  );
}

export default PostJob;