# Original JavaScript Code:
# const applicantsStatusSchema = (branch) => `
#     (
#         COAP VARCHAR(200) NOT NULL,
#         Offered text,
#         Accepted text,        
#         OfferCat text,
#         IsOfferPwd text,
#         OfferedRound text,
#         RetainRound text,
#         RejectOrAcceptRound text,
#         ManualUpdate text,
#         branch VARCHAR(255) DEFAULT '${branch}',
#         AppNo VARCHAR(200) NOT NULL UNIQUE,
#         FOREIGN KEY (AppNo) REFERENCES mtechappl (AppNo)
#     )
# `;
# module.exports = { applicantsStatusSchema };

def get_applicants_status_schema(branch: str) -> str:
    """
    Returns a SQL schema string for the applicants status table with a default branch value.
    """
    return f"""
    CREATE TABLE IF NOT EXISTS applicants_status (
        COAP TEXT NOT NULL,
        Offered TEXT,
        Accepted TEXT,        
        OfferCat TEXT,
        IsOfferPwd TEXT,
        OfferedRound TEXT,
        RetainRound TEXT,
        RejectOrAcceptRound TEXT,
        ManualUpdate TEXT,
        branch TEXT DEFAULT '{branch}',
        AppNo TEXT NOT NULL UNIQUE,
        FOREIGN KEY (AppNo) REFERENCES mtechappl(AppNo)
    );
    """
